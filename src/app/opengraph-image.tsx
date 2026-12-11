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
          padding: 64,
          color: "#FCFBF7",
          background: "#1D1D1B",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 12,
            height: "100%",
            position: "absolute",
            left: 0,
            top: 0,
            background: "#CEE49F",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", maxWidth: 760, paddingLeft: 18 }}>
          <div style={{ fontSize: 34, display: "flex", alignItems: "center", gap: 14, fontWeight: 700, color: "#FCFBF7" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={56} height={38} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ lineHeight: 1 }}>{site.shortName}</span>
              <span style={{ fontSize: 16, marginTop: 8, color: "#CEE49F", letterSpacing: 1 }}>INNOVATIONS LLP</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 4 }}>
            <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.02, display: "flex", flexDirection: "column" }}>
              <span>Ideas made tangible.</span>
              <span style={{ color: "#CEE49F" }}>Systems made useful.</span>
            </div>
            <div style={{ fontSize: 24, color: "#FCFBF7", display: "flex" }}>
              Print · Live products · Custom digital solutions
            </div>
            <div style={{ fontSize: 20, color: "#CEE49F", display: "flex", marginTop: 2 }}>
              Ahmedabad, India
            </div>
          </div>
        </div>
        <div
          style={{
            width: 272,
            height: 272,
            borderRadius: 48,
            background: "#CEE49F",
            border: "2px solid #CEE49F",
            alignSelf: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: 36,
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
