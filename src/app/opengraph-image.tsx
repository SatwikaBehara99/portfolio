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
          backgroundColor: "#090C14",
          color: "#F8FAFC",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(59, 130, 246, 0.2), transparent 45%), radial-gradient(circle at 15% 85%, rgba(129, 140, 248, 0.14), transparent 40%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                border: "1px solid rgba(148,163,184,0.28)",
                backgroundColor: "#111623",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "19px",
                fontWeight: 700,
                color: "#3B82F6",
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
              border: "1px solid rgba(59, 130, 246, 0.35)",
              backgroundColor: "rgba(59, 130, 246, 0.12)",
              color: "#60A5FA",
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
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: "-0.02em",
              maxWidth: "980px",
            }}
          >
            Building Intelligent Experiences with AI &amp; Full-Stack Engineering.
          </div>
          <div style={{ fontSize: "23px", color: "#CBD5E1", maxWidth: "880px" }}>
            LLM &amp; RAG Pipelines · Next.js · TypeScript · NestJS · PostgreSQL · React Native
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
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
