import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Link-preview card shown when the site is shared (LinkedIn, WhatsApp, X, Slack…).
// Generated once at build time. Colours and fonts follow the site (globals.css, layout.tsx):
// Dancing Script for the neon name, Onest for the rest. TTF files, because next/og can't read WOFF2.
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (file: string) => readFile(path.join(process.cwd(), "src/assets", file));

export default async function OpengraphImage() {
  const [photo, script, onestSemi, onestBold] = await Promise.all([
    asset("og-photo.png"),
    asset("fonts/DancingScript-Bold.ttf"),
    asset("fonts/Onest-SemiBold.ttf"),
    asset("fonts/Onest-Bold.ttf"),
  ]);
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const roles = site.role.split(" | ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#101828",
          position: "relative",
          fontFamily: "Onest",
        }}
      >
        {/* soft light behind the portrait, as on the home hero */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 60,
            width: 520,
            height: 520,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(16,24,40,0) 70%)",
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
              fontFamily: "Dancing Script",
              fontSize: 96,
              fontWeight: 700,
              color: "#f8fafc",
              lineHeight: 1.1,
              textShadow:
                "0 0 4px rgba(147,197,253,0.9), 0 0 14px rgba(59,130,246,1), 0 0 30px rgba(59,130,246,0.75)",
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 6 }}>
            {roles.map((role) => (
              <div key={role} style={{ fontSize: 30, fontWeight: 600, color: "#93c5fd" }}>
                {role}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, display: "flex", gap: 16 }}>
            <div
              style={{
                display: "flex",
                background: "#2563eb",
                color: "#fff",
                fontSize: 24,
                fontWeight: 700,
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
                fontWeight: 700,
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
    {
      ...size,
      fonts: [
        { name: "Dancing Script", data: script, weight: 700, style: "normal" },
        { name: "Onest", data: onestSemi, weight: 600, style: "normal" },
        { name: "Onest", data: onestBold, weight: 700, style: "normal" },
      ],
    },
  );
}
