import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Link-preview card shown when the site is shared (LinkedIn, WhatsApp, X, Slack…).
// Generated once at build time.
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "src/assets/og-photo.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#696969",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* light-blue radiant glow */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 40,
            width: 520,
            height: 520,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(214,238,246,0.95) 0%, rgba(173,216,230,0.6) 45%, rgba(105,105,105,0) 72%)",
          }}
        />

        {/* text */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 80,
            width: 720,
          }}
        >
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#add8e6",
              color: "#000",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 6,
              padding: "8px 22px",
              borderRadius: 9999,
            }}
          >
            HI, I&apos;M
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 82,
              fontWeight: 700,
              fontStyle: "italic",
              fontFamily: "serif",
              color: "#000",
              lineHeight: 1.05,
              textShadow: "0 0 18px rgba(214,238,246,1), 0 0 40px rgba(173,216,230,0.9)",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 5,
              color: "#000",
              textTransform: "uppercase",
            }}
          >
            {site.role}
          </div>
          <div style={{ marginTop: 40, display: "flex", gap: 16 }}>
            <div
              style={{
                display: "flex",
                background: "#000",
                color: "#fff",
                fontSize: 24,
                fontWeight: 600,
                padding: "14px 32px",
                borderRadius: 9999,
              }}
            >
              View my work
            </div>
            <div
              style={{
                display: "flex",
                background: "#d3d3d3",
                color: "#000",
                fontSize: 24,
                fontWeight: 600,
                padding: "14px 32px",
                borderRadius: 9999,
              }}
            >
              Get in touch
            </div>
          </div>
        </div>

        {/* portrait */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={315}
          height={560}
          style={{ position: "absolute", right: 160, bottom: 0 }}
        />
      </div>
    ),
    size,
  );
}
