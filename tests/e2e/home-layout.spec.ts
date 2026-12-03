import { expect, test } from "@playwright/test";
import sharp from "sharp";

const viewports = [360, 390, 768, 1024, 1280, 1536];

test("homepage remains readable and free of horizontal overflow at key widths", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  const rejectCookies = page.getByRole("button", { name: "Reject non-essential" });
  await expect(rejectCookies).toBeVisible();
  await rejectCookies.click();
  await expect(page.locator('[aria-labelledby="consent-title"]')).toHaveCount(0);

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".product-ledger tbody tr")).toHaveCount(4);
  await expect(page.locator(".work-card")).toHaveCount(3);

  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(100);

    const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    for (const position of [0, 0.25, 0.5, 0.75]) {
      await page.evaluate((ratio) => window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * ratio), position);
      await page.waitForTimeout(350);

      const layout = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const candidates = Array.from(document.querySelectorAll<HTMLElement>("h1,h2,h3,p,a,button,li,th,td"))
          .filter((element) => {
            if (!element.innerText.trim() || element.closest("[aria-hidden='true']")) return false;
            return !Array.from(element.children).some((child) =>
              child instanceof HTMLElement && child.matches("h1,h2,h3,p,a,button,li,th,td"),
            );
          })
          .map((element) => ({ element, rect: element.getBoundingClientRect() }))
          .filter(({ rect }) => rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight);

        const overlaps: string[] = [];
        for (let first = 0; first < candidates.length; first += 1) {
          for (let second = first + 1; second < candidates.length; second += 1) {
            const a = candidates[first];
            const b = candidates[second];
            if (a.element.contains(b.element) || b.element.contains(a.element)) continue;
            const overlapX = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
            const overlapY = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
            if (overlapX > 2 && overlapY > 2) {
              overlaps.push(`${a.element.tagName.toLowerCase()} "${a.element.innerText.trim().slice(0, 45)}" overlaps ${b.element.tagName.toLowerCase()} "${b.element.innerText.trim().slice(0, 45)}"`);
            }
          }
        }

        return {
          viewportWidth,
          documentWidth: document.documentElement.scrollWidth,
          overlaps,
        };
      });

      expect(layout.documentWidth, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(layout.viewportWidth);
      expect(layout.overlaps, `text overlap at ${width}px and ${Math.round(position * 100)}% scroll`).toEqual([]);
    }

    expect(maxScroll).toBeGreaterThan(0);
  }

  expect(pageErrors).toEqual([]);
});

test("home intro counts to 100 and is skipped after its first visit", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto("/");

  const intro = page.locator(".home-intro");
  await expect(intro).toBeVisible();
  const progress = intro.locator(".home-intro-track");
  const startingProgress = Number(await progress.getAttribute("aria-valuenow"));
  expect(startingProgress).toBeGreaterThanOrEqual(1);
  expect(startingProgress).toBeLessThan(100);
  await expect(progress).toHaveAttribute("aria-valuenow", "100");
  await expect(intro).toBeHidden({ timeout: 5000 });
  await expect(page.locator("html")).toHaveAttribute("data-intro-seen", "true");

  await page.reload();
  await expect(intro).toBeHidden();
  await context.close();
});

test("hero is full-bleed at target viewports and navbar transitions over it", async ({ page }) => {
  const viewports = [
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
    { width: 1366, height: 768 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ];

  await page.goto("/");
  const rejectCookies = page.getByRole("button", { name: "Reject non-essential" });
  await expect(rejectCookies).toBeVisible();
  await rejectCookies.click();
  await expect(page.locator('[aria-labelledby="consent-title"]')).toHaveCount(0);

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.evaluate(() => window.scrollTo(0, 0));
    const hero = page.locator(".home-hero");
    const geometry = await hero.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        left: rect.left,
        width: rect.width,
        height: rect.height,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        borderRadius: style.borderRadius,
        margin: style.margin,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        headerBottom: document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0,
        headerColor: document.querySelector(".site-header") ? getComputedStyle(document.querySelector(".site-header")!).color : "",
        brandColor: document.querySelector(".site-header-inner > a") ? getComputedStyle(document.querySelector(".site-header-inner > a")!).color : "",
        headingTop: element.querySelector("h1")?.getBoundingClientRect().top ?? 0,
      };
    });

    expect(geometry.left, `hero left edge at ${viewport.width}px`).toBe(0);
    expect(geometry.width, `hero width at ${viewport.width}px`).toBe(geometry.viewportWidth);
    expect(geometry.height, `hero height at ${viewport.width}px`).toBeGreaterThanOrEqual(geometry.viewportHeight);
    expect(geometry.borderRadius, `hero border radius at ${viewport.width}px`).toBe("0px");
    expect(geometry.margin, `hero margin at ${viewport.width}px`).toBe("0px");
    expect(geometry.scrollWidth, `horizontal overflow at ${viewport.width}px`).toBeLessThanOrEqual(geometry.clientWidth);
    expect(geometry.headingTop, `hero heading overlaps header at ${viewport.width}px`).toBeGreaterThanOrEqual(geometry.headerBottom);
    expect(geometry.headerColor, `header text contrast at ${viewport.width}px`).toBe("rgb(255, 255, 255)");
    expect(geometry.brandColor, `wordmark contrast at ${viewport.width}px`).toBe("rgb(255, 255, 255)");

    const screenshot = await page.screenshot({ animations: "disabled" });
    const { data, info } = await sharp(screenshot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const rightEdge = info.width - Math.max(20, Math.ceil(info.width * 0.02));
    const edgePoints: [number, number][] = [];
    for (let x = 0; x <= rightEdge; x += 1) edgePoints.push([x, 0]);
    for (let y = 0; y < info.height; y += 1) edgePoints.push([0, y], [rightEdge, y]);
    const nonInkEdgePixels: string[] = [];
    for (const [x, y] of edgePoints) {
      const offset = (y * info.width + x) * info.channels;
      const pixel = [data[offset], data[offset + 1], data[offset + 2]];
      if (pixel[0] >= 80 || pixel[1] >= 80 || pixel[2] >= 100) {
        nonInkEdgePixels.push(`(${x},${y})=${pixel.join(",")}`);
      }
    }
    expect(nonInkEdgePixels, `non-ink screenshot edge pixels at ${viewport.width}px`).toEqual([]);
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  const header = page.locator(".site-header");
  await expect(header).toHaveClass(/is-over-hero/);
  await expect.poll(() => header.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgba(0, 0, 0, 0)");
  await expect.poll(() => header.evaluate((element) => getComputedStyle(element.querySelector(".site-header-inner > a")!).color)).toBe("rgb(255, 255, 255)");

  await page.evaluate(() => window.scrollTo(0, 100));
  await expect(header).not.toHaveClass(/is-over-hero/);
  await expect(header).not.toHaveClass(/is-hidden/);
  await expect.poll(() => header.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgb(255, 255, 255)");
  await expect.poll(() => header.evaluate((element) => getComputedStyle(element).color)).toBe("rgb(30, 27, 46)");

  await page.evaluate(() => window.scrollTo(0, 200));
  await expect(header).toHaveClass(/is-hidden/);
  await page.evaluate(() => window.scrollTo(0, 180));
  await expect(header).not.toHaveClass(/is-hidden/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveClass(/is-over-hero/);
});

test("mobile hero cumulative layout shift stays below 0.05", async ({ page }) => {
  await page.addInitScript(() => {
    document.documentElement.dataset.cls = "0";
    new PerformanceObserver((list) => {
      const current = Number(document.documentElement.dataset.cls ?? "0");
      const total = list.getEntries().reduce((sum, entry) => {
        const shift = entry as PerformanceEntry & { value: number; hadRecentInput: boolean };
        return sum + (shift.hadRecentInput ? 0 : shift.value);
      }, current);
      document.documentElement.dataset.cls = String(total);
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.querySelector<HTMLImageElement>(".home-hero-preview img")?.decode();
  });
  await page.waitForTimeout(500);

  const cls = await page.evaluate(() => Number(document.documentElement.dataset.cls ?? "0"));
  expect(cls).toBeLessThan(0.05);
});

test("site menu supports keyboard dismissal and focus return", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Menu" });
  await menuButton.click();
  await expect(page.getByRole("dialog", { name: "Priinteve site menu" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Site sections" })).toBeVisible();
  await page.keyboard.press("Escape");

  await expect(page.getByRole("dialog", { name: "Priinteve site menu" })).toHaveCount(0);
  await expect(menuButton).toBeFocused();
});

test("desktop navigation exposes individual product and service pages", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const dropdowns = page.locator(".desktop-nav details");
  await dropdowns.nth(0).locator("summary").click();
  await expect(page.getByRole("link", { name: "Nectcard", exact: true })).toHaveAttribute("href", "/products/nectcard");
  await expect.poll(() => dropdowns.nth(0).locator(".nav-dropdown-panel").evaluate((panel) => getComputedStyle(panel).color))
    .toBe("rgb(30, 27, 46)");

  await dropdowns.nth(1).locator("summary").click();
  await expect(page.getByRole("link", { name: "WhatsApp Bots", exact: true })).toHaveAttribute("href", "/services/whatsapp-bots");
  await page.locator("#home").click({ position: { x: 80, y: 450 } });
  await expect(dropdowns.nth(1)).toHaveJSProperty("open", false);
});

test("mobile menu dismisses when clicking outside the panel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("dialog", { name: "Priinteve site menu" })).toBeVisible();
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.getByRole("dialog", { name: "Priinteve site menu" })).toHaveCount(0);
});

test("theme toggle switches the page palette and remembers the selection", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor)).toBe("rgb(30, 27, 46)");
  await page.locator(".desktop-nav details").first().locator("summary").click();
  await expect.poll(() => page.locator(".nav-products-panel").evaluate((panel) => getComputedStyle(panel).color))
    .toBe("rgb(255, 255, 255)");
  await page.locator("#home").click({ position: { x: 80, y: 450 } });
  await expect.poll(() => page.locator(".home-products").evaluate((section) => getComputedStyle(section).backgroundColor))
    .toBe("rgb(40, 37, 58)");
  await page.evaluate(() => window.scrollTo(0, 100));
  await expect.poll(() => page.locator(".site-header").evaluate((header) => getComputedStyle(header).backgroundColor))
    .toBe("rgb(40, 37, 58)");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("priinteve-theme"))).toBe("dark");

  await page.goto("/digital-solutions");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => page.locator("main .bg-surface").first().evaluate((surface) => getComputedStyle(surface).backgroundColor))
    .toBe("rgb(40, 37, 58)");

  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect.poll(() => page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor)).toBe("rgb(247, 245, 252)");
});

test("FAQ accordion works with keyboard input", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const rejectCookies = page.getByRole("button", { name: "Reject non-essential" });
  await expect(rejectCookies).toBeVisible();
  await rejectCookies.click();
  await expect(page.locator('[aria-labelledby="consent-title"]')).toHaveCount(0);

  const question = page.getByRole("button", { name: /How are Priinteve's three divisions connected/ });
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  const answer = page.locator(`#${await question.getAttribute("aria-controls")}`);
  await expect(answer).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "false");
});

test("homepage content stays visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3100/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#products-heading")).toBeVisible();
  await expect(page.locator(".process-list li").first()).toBeVisible();
  await expect(page.locator("#faq-heading")).toBeVisible();
  await context.close();
});

test("all published page routes respond successfully", async ({ page }) => {
  const routes = [
    "/",
    "/about",
    "/accessibility",
    "/contact",
    "/cookie-policy",
    "/digital-solutions",
    "/disclaimer",
    "/faq",
    "/grievance-redressal",
    "/our-work",
    "/our-work/quantivo",
    "/our-work/royal-timber",
    "/our-work/premium-cashew-ecommerce",
    "/print",
    "/privacy-policy",
    "/products",
    "/products/nectcard",
    "/products/ventadot",
    "/products/xerox-buddy",
    "/products/salonly",
    "/services/website-design-development",
    "/services/custom-web-applications",
    "/services/ecommerce-websites",
    "/services/whatsapp-catalog",
    "/services/custom-software",
    "/services/crm-erp",
    "/services/nfc-qr-solutions",
    "/services/whatsapp-bots",
    "/services/telegram-bots",
    "/services/ai-agents",
    "/services/business-automation",
    "/services/ai-integrations",
    "/services/seo-google-business",
    "/services/branding",
    "/refund-policy",
    "/terms",
  ];

  for (const route of routes) {
    const response = await page.request.get(route);
    expect(response?.status(), `${route} should load`).toBe(200);
  }
});
