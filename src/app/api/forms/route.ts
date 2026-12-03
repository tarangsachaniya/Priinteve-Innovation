import nodemailer from "nodemailer";
import type { FormKind } from "@/lib/forms";

const EMAIL_RE = /^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\]+$/;

function recipients(sender: string) {
  const list = (process.env.FORM_RECIPIENTS ?? "")
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
  if (list.length) return list;
  return [sender];
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, { n: number; reset: number }>();

function limited(request: Request) {
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { n: 1, reset: now + WINDOW_MS });
    return false;
  }
  return ++entry.n > MAX_PER_WINDOW;
}

const TURNSTILE_TEST_SECRET_KEY = "1x0000000000000000000000000000000AA";

type FormFields = [string, string][];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isFormKind(value: unknown): value is FormKind {
  return value === "enquiry" || value === "print" || value === "waitlist";
}

function isFormFields(value: unknown): value is FormFields {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 20 &&
    value.every(
      (entry) =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        typeof entry[0] === "string" &&
        entry[0].trim().length > 0 &&
        entry[0].length <= 100 &&
        typeof entry[1] === "string" &&
        entry[1].length <= 2000,
    )
  );
}

async function verifyCaptcha(token: unknown, request: Request): Promise<boolean> {
  const secret =
    process.env.TURNSTILE_SECRET_KEY ||
    (process.env.NODE_ENV === "development" ? TURNSTILE_TEST_SECRET_KEY : undefined);
  if (!secret) {
    console.error("Form spam protection is not configured. Set TURNSTILE_SECRET_KEY.");
    throw new Error("Spam protection is temporarily unavailable.");
  }
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return false;

  const body = new URLSearchParams({ secret, response: token });
  const remoteIp = request.headers.get("cf-connecting-ip");
  if (remoteIp) body.set("remoteip", remoteIp);

  let response: Response;
  try {
    response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Cloudflare Turnstile verification request failed.", error);
    throw new Error("Spam protection could not be reached.");
  }

  if (!response.ok) {
    console.error("Cloudflare Turnstile verification returned an unsuccessful HTTP status.", response.status);
    throw new Error("Spam protection could not be reached.");
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch (error) {
    console.error("Cloudflare Turnstile verification returned an invalid response.", error);
    throw new Error("Spam protection could not be reached.");
  }
  return (
    isRecord(result) &&
    result.success === true &&
    (result.action === "website_form" ||
      (process.env.NODE_ENV === "development" && (result.action === "test" || result.action == null)))
  );
}

export async function POST(request: Request) {
  if (limited(request)) {
    return Response.json(
      { ok: false, error: "Too many messages from your connection. Please try again in a few minutes." },
      { status: 429 },
    );
  }
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid form submission." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ ok: false, error: "Please check the submitted form and try again." }, { status: 400 });
  }
  const kind = payload.kind;
  const fields = payload.fields;
  if (!isFormKind(kind) || !isFormFields(fields)) {
    return Response.json({ ok: false, error: "Please check the submitted form and try again." }, { status: 400 });
  }

  const get = (label: string) => fields.find(([name]) => name.toLowerCase() === label)?.[1] ?? "";
  const name = get("name").trim();
  const email = get("email").trim();
  const phone = get("phone").trim();

  if (!name) return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });

  if (kind === "print") {
    if (!email && !phone) {
      return Response.json(
        { ok: false, error: "Please enter a phone number or email address so we can reply." },
        { status: 400 },
      );
    }
    if (email && (email.length > 254 || !EMAIL_RE.test(email))) {
      return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }
  } else {
    if (email.length > 254 || !EMAIL_RE.test(email)) {
      return Response.json(
        { ok: false, error: "Please enter a valid email address so we can reply." },
        { status: 400 },
      );
    }
  }

  if (kind === "enquiry" && !get("message").trim()) {
    return Response.json({ ok: false, error: "Please enter a message." }, { status: 400 });
  }

  try {
    if (!(await verifyCaptcha(payload.captchaToken, request))) {
      return Response.json(
        { ok: false, error: "Please complete the verification check and try again." },
        { status: 400 },
      );
    }
  } catch {
    return Response.json(
      { ok: false, error: "Verification service is temporarily unavailable. You can send via WhatsApp directly." },
      { status: 503 },
    );
  }

  const mailUser = process.env.GMAIL_USER ?? process.env.EMAIL_USER;
  const mailPass = (process.env.GMAIL_APP_PASSWORD ?? process.env.EMAIL_PASS)?.replace(/\s/g, "");
  const mailHost = process.env.EMAIL_HOST || "smtp.gmail.com";
  const mailPort = Number(process.env.EMAIL_PORT || 465);
  const mailFrom = process.env.EMAIL_FROM || mailUser;

  if (!mailUser || !mailPass) {
    console.error("Form email delivery is not configured.");
    return Response.json(
      {
        ok: false,
        error: "Email delivery is currently unavailable. Please send your enquiry via WhatsApp or email contact@priinteve.com.",
      },
      { status: 503 },
    );
  }

  const subject =
    kind === "print"
      ? `Printing enquiry: ${get("printing category").replace(/[\r\n]/g, "").slice(0, 100) || "Custom Print"}`
      : kind === "waitlist"
        ? "Priinteve Printing waitlist signup"
        : `Website enquiry: ${get("enquiry about").replace(/[\r\n]/g, "").slice(0, 100) || "Priinteve"}`;

  const text = fields.map(([label, value]) => `${label.replace(/[\r\n]/g, "")}: ${value}`).join("\n");
  const transporter = nodemailer.createTransport({
    host: mailHost,
    port: mailPort,
    secure: mailPort === 465,
    auth: { user: mailUser, pass: mailPass },
  });

  try {
    await transporter.sendMail({
      from: mailFrom?.includes("<") ? mailFrom : { name: "Priinteve Website", address: mailUser },
      to: recipients(mailUser),
      ...(email ? { replyTo: email } : {}),
      subject,
      text,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to send website form email.", error);
    return Response.json(
      {
        ok: false,
        error: "We could not send your message right now. Please send via WhatsApp or email contact@priinteve.com.",
      },
      { status: 502 },
    );
  }
}
