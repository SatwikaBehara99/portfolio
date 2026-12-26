import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Behara Satwika — Generative AI & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090B10",
          color: "#F3F5F8",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(99, 140, 255, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(45, 212, 191, 0.16), transparent 40%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.16)",
                backgroundColor: "#111520",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                color: "#638CFF",
              }}
            >
              BS
            </div>
            <span style={{ fontSize: "22px", fontWeight: 600 }}>Behara Satwika</span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(45, 212, 191, 0.35)",
              backgroundColor: "rgba(45, 212, 191, 0.1)",
              color: "#2DD4BF",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Generative AI &amp; Full-Stack Developer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              maxWidth: "980px",
            }}
          >
            Building Intelligent Experiences with AI &amp; Full-Stack Engineering.
          </div>
          <div style={{ fontSize: "24px", color: "#B4BCCB", maxWidth: "880px" }}>
            LLM &amp; RAG Pipelines · Next.js · TypeScript · NestJS · PostgreSQL · React Native
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#828C9E",
          }}
        >
          <span>QuickPick · SpendWise AI · BuyBasket · AI-Driven LMS · Emotion Detector</span>
          <span>Andhra Pradesh, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
