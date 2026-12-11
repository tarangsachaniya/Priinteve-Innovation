import { expect, test } from "@playwright/test";

const DEMO = "https://wa.me/919662070751?text=Hi%20Ventadot%2C%20I%20would%20like%20a%20demo%20for%20my%20lab.";
const START = "https://wa.me/919909070751?text=Hi%20Ventadot%2C%20I%20want%20to%20start%20using%20Ventadot%20for%20my%20lab.";

for (const path of ["/ai-automations", "/ai-automations/privacy"]) {
  test(`${path} serves a single h1, valid JSON-LD and both CTAs`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(`a[href="${DEMO}"]`).first()).toBeAttached();
    await expect(page.locator(`a[href="${START}"]`).first()).toBeAttached();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://about.priinteve.com${path}`);

    for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(() => JSON.parse(json)).not.toThrow();
    }
    expect(errors).toEqual([]);
  });
}

test("landing page has no horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/ai-automations");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("reduced motion shows final states immediately", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ai-automations");
  await expect(page.locator("#chat .msg").last()).toContainText("Your report is ready");
  await expect(page.locator('[data-count="412"]')).toHaveText("412");
});

test("sitemap lists the new pages", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toContain("/ai-automations</loc>");
  expect(xml).toContain("/ai-automations/privacy</loc>");
});
