import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pransu Mishra | Computer Science Student & Aspiring AI/ML Engineer";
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
          background: "#0a0a0a",
          color: "#f0ede8",
          border: "2px solid rgba(240,237,232,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 700,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.22em",
              color: "#ff5a1f",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            PRANSU / BUILDS
          </div>
          <div
            style={{
              fontSize: 70,
              fontWeight: 400,
              lineHeight: 1.06,
              marginBottom: 20,
            }}
          >
            Pransu Mishra
          </div>
          <div
            style={{
              fontSize: 28,
              color: "rgba(240,237,232,0.65)",
              lineHeight: 1.35,
            }}
          >
            Computer Science Student · Aspiring AI/ML Engineer
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 20,
              color: "rgba(240,237,232,0.45)",
            }}
          >
            Kalyan, Maharashtra, India
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 260,
            height: 260,
            borderRadius: "9999px",
            overflow: "hidden",
            border: "2px solid rgba(255,90,31,0.55)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt="Pransu Mishra"
            width={260}
            height={260}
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
