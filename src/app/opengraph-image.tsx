import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Link-preview card shown when the site is shared (LinkedIn, WhatsApp, X, Slack…).
// Generated once at build time. Colours follow the site palette in globals.css.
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
          background: "#101828",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* blue radiant glow */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 40,
            width: 520,
            height: 520,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(147,197,253,0.55) 0%, rgba(59,130,246,0.35) 45%, rgba(16,24,40,0) 72%)",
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
              background: "rgba(59,130,246,0.18)",
              border: "2px solid rgba(147,197,253,0.5)",
              color: "#93c5fd",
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
              color: "#f8fafc",
              lineHeight: 1.05,
              textShadow: "0 0 18px rgba(59,130,246,0.9), 0 0 40px rgba(59,130,246,0.6)",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#93c5fd",
              textTransform: "uppercase",
              lineHeight: 1.4,
            }}
          >
            {site.role}
          </div>
          <div style={{ marginTop: 40, display: "flex", gap: 16 }}>
            <div
              style={{
                display: "flex",
                background: "#3b82f6",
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
                background: "#1d2939",
                border: "2px solid rgba(147,197,253,0.5)",
                color: "#f8fafc",
                fontSize: 24,
                fontWeight: 600,
                padding: "12px 30px",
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
