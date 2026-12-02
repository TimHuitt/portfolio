import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tim Huitt, Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#fafafa",
          width: "100%",
          height: "100%",
          display: "flex",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left panel */}
        <div
          style={{
            width: 580,
            padding: "56px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Profile + name */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img
              src="https://portfolio.timhuitt.com/profile.png"
              width={52}
              height={52}
              style={{ borderRadius: 26 }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: "#111" }}>
                Tim Huitt
              </span>
              <span style={{ fontSize: 13, color: "#999" }}>Brookfield, CT</span>
            </div>
          </div>

          {/* Headline + CTA */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 70,
                fontWeight: 800,
                color: "#111",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              Full-stack
            </span>
            <span
              style={{
                fontSize: 70,
                fontWeight: 800,
                color: "#111",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              engineer.
            </span>
            <span
              style={{
                marginTop: 20,
                fontSize: 20,
                color: "#666",
                lineHeight: 1.5,
              }}
            >
              React, Next.js, TypeScript, Node.js, PostgreSQL, AWS.
            </span>
            <span
              style={{
                marginTop: 22,
                fontSize: 20,
                fontWeight: 600,
                color: "#7c6af7",
              }}
            >
              Open to new roles →
            </span>
          </div>

          {/* Domain */}
          <span style={{ fontSize: 15, color: "#bbb", letterSpacing: "0.03em" }}>
            portfolio.timhuitt.com
          </span>
        </div>

        {/* Right panel: project screenshot */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-start",
            background: "#efefef",
          }}
        >
          <img
            src="https://portfolio.timhuitt.com/images/example-cases.jpg"
            width={640}
            height={630}
            style={{ objectFit: "cover", objectPosition: "top left" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
