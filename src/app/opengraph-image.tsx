import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const png = await sharp(await readFile(path.join(process.cwd(), "public", "logo-mark.webp"))).png().toBuffer();
  const logo = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: 76,
          color: "#1E1B2E",
          background: "#F7F5FC",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", maxWidth: 740 }}>
          <div style={{ fontSize: 40, display: "flex", alignItems: "center", gap: 16, fontWeight: 700, color: "#1E1B2E" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={64} height={44} alt="" />
            <div style={{ display: "flex" }}>{site.shortName}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.08, color: "#1E1B2E", display: "flex" }}>
              Ideas, made real.
            </div>
            <div style={{ fontSize: 26, color: "#1E1B2E", display: "flex" }}>
              Print · Products · Digital — {site.location.city}
            </div>
          </div>
        </div>
        <div
          style={{
            width: 280,
            height: 280,
            borderRadius: 48,
            background: "#C4B5FD",
            border: "2px solid #8B5CF6",
            alignSelf: "flex-end",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={196} height={134} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
