const DEFAULT_KEY = "5b6d7db1c5ed4f8b9a0c2e317ad8f6";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null || !("urls" in payload) || !Array.isArray(payload.urls)) {
    return Response.json({ ok: false, error: "Provide a urls array." }, { status: 400 });
  }

  const urls = payload.urls
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .filter((value) => value.startsWith("https://"))
    .slice(0, 100);

  if (urls.length === 0) {
    return Response.json({ ok: false, error: "No valid HTTPS URLs supplied." }, { status: 400 });
  }

  const key = process.env.INDEXNOW_KEY || DEFAULT_KEY;
  const host = "about.priinteve.com";
  const body = { host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls };

  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("IndexNow submission failed.", response.status);
      return Response.json(
        { ok: false, error: `IndexNow returned HTTP ${response.status}.` },
        { status: 502 },
      );
    }

    return Response.json({ ok: true, submitted: urls.length });
  } catch (error) {
    console.error("IndexNow submission could not reach the service.", error);
    return Response.json({ ok: false, error: "IndexNow service is unavailable." }, { status: 502 });
  }
}
