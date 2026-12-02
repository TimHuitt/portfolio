import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tim Huitt, Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const interBold = await fetch(
    "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZJhiJ-Ek-_EeA.woff2",
  ).then((r) => r.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          background: "#111111",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 90px",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            color: "#8b7cf8",
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          SOFTWARE ENGINEER
        </div>
        <div
          style={{
            color: "#f2f2f2",
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            marginBottom: 36,
          }}
        >
          Tim Huitt
        </div>
        <div
          style={{
            color: "#888",
            fontSize: 30,
            lineHeight: 1.5,
            maxWidth: 820,
            marginBottom: 32,
          }}
        >
          Full-stack engineer building production web apps with React, Next.js,
          TypeScript, and AWS.
        </div>
        <div
          style={{
            color: "#8b7cf8",
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          Open to new roles →
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 72,
            right: 90,
            color: "#444",
            fontSize: 20,
            letterSpacing: "0.04em",
          }}
        >
          portfolio.timhuitt.com
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Inter", data: interBold, weight: 700 }] },
  );
}
