import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/content";

export const alt = "Second Serve: Email & SMS retention for Brisbane restaurants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/second-serve-logo-800.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F8F3EA", padding: 72, color: "#1F2A24" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={480} height={106} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Give every guest a reason to come back.</div>
          <div style={{ marginTop: 24, fontSize: 34, color: "#4A5550" }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ background: "#B94E2A", color: "#fff", fontSize: 30, fontWeight: 700, padding: "16px 32px", borderRadius: 999 }}>Book a free guest-list audit</div>
        </div>
      </div>
    ),
    size,
  );
}
