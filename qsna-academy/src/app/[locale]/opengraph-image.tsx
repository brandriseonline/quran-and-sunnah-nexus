import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Quran & Sunnah Nexus Academy — Online Quran & Islamic Studies";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #174c3a 0%, #0f3528 100%)",
          color: "#f7f4ec",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 14,
              background: "#b18a43",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
              color: "#174c3a",
            }}
          >
            Q
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 22, letterSpacing: 6, color: "#d9b979" }}>QSNA</div>
            <div style={{ fontSize: 24, color: "#f7f4ec" }}>Online worldwide</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 30, color: "#e8e0ce" }}>{siteConfig.tagline}</div>
          <div style={{ display: "flex", gap: 18, marginTop: 12 }}>
            <div
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                border: "2px solid #b18a43",
                fontSize: 22,
                color: "#f7f4ec",
              }}
            >
              Quran · Tajweed · Hifz · Arabic · Islamic Studies
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#d9b979",
            borderTop: "1px solid #b18a4344",
            paddingTop: 24,
          }}
        >
          <div>{siteConfig.contact.email}</div>
          <div>Free trial available</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
