import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#e0f2fe",
          padding: "72px",
          color: "#0f172a",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            borderRadius: "24px",
            border: "1px solid #cbd5e1",
            padding: "48px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div style={{ fontSize: 34, color: "#0369a1" }}>{siteConfig.name}</div>
          <div style={{ fontSize: 58, lineHeight: 1.1 }}>{siteConfig.tagline}</div>
          <div style={{ fontSize: 26, color: "#334155" }}>Area of Operation - GTA</div>
        </div>
      </div>
    ),
    size,
  );
}
