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
          backgroundColor: "#111111",
          color: "#F8F9F6",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#737373",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#F8F9F6", fontWeight: 600 }}>CHIKOMA.</span>
          <span>LUSAKA, ZAMBIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              width: 64,
              height: 6,
              backgroundColor: "#C6F36B",
            }}
          />
          <div
            style={{
              fontSize: 54,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            Software Engineer | IT Support | AI Enthusiast | Digital Specialist
          </div>
          <div style={{ fontSize: 24, color: "#A3A3A3", maxWidth: 880 }}>
            Chikoma Sakala · Practical software, enterprise IT systems &amp; 3D career journey
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: 28,
            fontSize: 20,
            color: "#737373",
          }}
        >
          <span style={{ color: "#F8F9F6" }}>BSc Computing (Merit) · ICTAZ Licentiate Member</span>
          <span style={{ color: "#C6F36B" }}>chikoma-portofolio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
