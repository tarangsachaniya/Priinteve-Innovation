import { downloadGroups, type ReleaseSource } from "@/content/downloads";

/**
 * Latest published app builds, read from the same public endpoints the apps
 * update themselves from. Publishing a build in a product's admin panel updates
 * /downloads within the revalidate window, with no deploy.
 */

const trim = (url: string) => url.replace(/\/+$/, "");
const VENTADOT_API_URL = trim(process.env.VENTADOT_API_URL || "https://cards-api.priinteve.com");
const SALONLY_API_URL = trim(process.env.SALONLY_API_URL || "https://salon.priinteve.com");
const PRINTEVE_API_URL = trim(process.env.PRINTEVE_API_URL || "https://api.priinteve.com");

export const RELEASES_REVALIDATE = 600;

export type AppRelease = { version: string; url: string; sizeBytes: number; releasedOn: string | null };

type Json = Record<string, unknown>;

function endpoint(source: ReleaseSource): string {
  switch (source.api) {
    case "ventadot":
      return `${VENTADOT_API_URL}/api/app-updates/latest?${new URLSearchParams({ platform: source.platform, channel: "stable" })}`;
    case "salonly":
      // versionCode=0 asks "what is newer than nothing", which is always the current release
      return `${SALONLY_API_URL}/api/app/latest?versionCode=0`;
    case "printeve":
      return `${PRINTEVE_API_URL}/v1/app/app-update/latest?${new URLSearchParams({ platform: source.platform, channel: "stable" })}`;
  }
}

/** Only https links to S3 are ever rendered, whatever an API returns. */
function safeS3Url(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const u = new URL(value);
    return u.protocol === "https:" && u.hostname.endsWith(".amazonaws.com") ? u.toString() : null;
  } catch {
    return null;
  }
}

/** The three backends return different shapes; this maps each to one AppRelease. */
function normalise(source: ReleaseSource, body: Json): AppRelease | null {
  if (body.success !== true) return null;
  const d: Json = source.api === "printeve" ? ((body.data as Json | undefined) ?? {}) : body;
  const url = safeS3Url(source.api === "salonly" ? d.apkUrl : d.download_url);
  const version = source.api === "salonly" ? d.versionName : d.version;
  if (!url || typeof version !== "string") return null;
  const size = Number(source.api === "salonly" ? d.sizeBytes : d.file_size);
  const date = d.release_date;
  return { version, url, sizeBytes: Number.isFinite(size) ? size : 0, releasedOn: typeof date === "string" ? date : null };
}

/** The current release for one build, or null when nothing is published or the API is unreachable. */
export async function getRelease(source: ReleaseSource): Promise<AppRelease | null> {
  try {
    const res = await fetch(endpoint(source), { next: { revalidate: RELEASES_REVALIDATE }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return normalise(source, (await res.json()) as Json);
  } catch {
    return null;
  }
}

const buildKey = (appId: string, i: number) => `${appId}:${i}`;

/** Every build on the page, fetched in parallel. Look results up with `releaseFor`. */
export async function getAllReleases(): Promise<Map<string, AppRelease | null>> {
  const jobs = downloadGroups.flatMap((g) => g.apps.flatMap((a) => a.builds.map((b, i) => [buildKey(a.id, i), b.source] as const)));
  const results = await Promise.all(jobs.map(([, source]) => getRelease(source)));
  return new Map(jobs.map(([key], i) => [key, results[i]]));
}

export const releaseFor = (releases: Map<string, AppRelease | null>, appId: string, i: number) => releases.get(buildKey(appId, i)) ?? null;

export function formatSize(bytes: number): string {
  if (!bytes) return "";
  return bytes >= 1024 * 1024 ? `${Math.round(bytes / 1024 / 1024)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatReleaseDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
