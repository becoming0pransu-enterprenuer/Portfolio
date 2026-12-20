import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pransu Mishra | Software Developer & IoT Innovator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photoBuffer = await readFile(
    path.join(process.cwd(), "public", "pransu.jpg")
  );
  const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "linear-gradient(135deg, #07090d 0%, #0d1626 55%, #0a1b38 100%)",
          color: "#e8ecf2",
          border: "2px solid #1d2530",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 680,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.22em",
              color: "#60a5fa",
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            PRANSU.
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.08,
              marginBottom: 20,
            }}
          >
            Pransu Mishra
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#8b93a1",
              lineHeight: 1.35,
            }}
          >
            Software Developer • IoT Innovator
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 22,
              color: "#60a5fa",
            }}
          >
            pransu-mishra-portfolio.vercel.app
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 280,
            height: 280,
            borderRadius: "9999px",
            overflow: "hidden",
            border: "4px solid #3b82f6",
            boxShadow: "0 0 48px rgba(59, 130, 246, 0.35)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt="Pransu Mishra"
            width={280}
            height={280}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 25%",
            }}
          />
        </div>
      </div>
    ),
    size
  );
}
