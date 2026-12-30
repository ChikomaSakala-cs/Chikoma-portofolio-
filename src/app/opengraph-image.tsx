import { ImageResponse } from "next/og";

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
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#A1A1AA",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>CHIKOMA.</span>
          <span>LUSAKA, ZAMBIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 940,
            }}
          >
            I build technology that solves real problems.
          </div>
          <div style={{ fontSize: 26, color: "#A1A1AA", maxWidth: 880 }}>
            Chikoma Sakala · Software Engineering, AI, Cybersecurity, IT Systems &amp; Visual Design
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: 28,
            fontSize: 20,
            color: "#D4D4D8",
          }}
        >
          <span>BSc Computing (Merit) · ICTAZ Licentiate Member</span>
          <span>chikoma-portofolio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
