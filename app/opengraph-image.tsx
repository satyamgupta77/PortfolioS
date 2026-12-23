import { ImageResponse } from "next/og";

export const alt = "Satyam Gupta, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          color: "white",
          background: "linear-gradient(135deg, #04141a 0%, #000000 45%, #1a0b2e 100%)",
        }}
      >
        <div style={{ fontSize: 36, color: "#22d3ee" }}>Full Stack Developer</div>
        <div style={{ fontSize: 124, fontWeight: 700, marginTop: 16 }}>Satyam Gupta</div>
        <div style={{ fontSize: 38, color: "#a1a1aa", marginTop: 24 }}>
          Next.js, Node.js and React Native
        </div>
      </div>
    ),
    size
  );
}
