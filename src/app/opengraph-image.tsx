import { ImageResponse } from "next/og";

export const alt = "Pransu Mishra | Software Developer & IoT Innovator";
export const size = { width: 1200, height: 630 };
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
          padding: "80px",
          background: "#07090d",
          color: "#e8ecf2",
          border: "2px solid #1d2530",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.2em",
            color: "#60a5fa",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          PRANSU.
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Pransu Mishra
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#8b93a1",
            maxWidth: 900,
          }}
        >
          Software Developer & IoT Innovator — Building KAVYNX and impactful
          technology products.
        </div>
      </div>
    ),
    size
  );
}
