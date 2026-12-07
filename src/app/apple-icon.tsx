import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// iPhone/iPad home-screen icon (180×180), generated at build time (iOS rounds the corners).
// A script "Y" from the neon hero, glowing on navy. Same mark as icon.tsx.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const script = await readFile(path.join(process.cwd(), "src/assets/fonts/DancingScript-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101828",
          color: "#f8fafc",
          fontFamily: "Dancing Script",
          fontSize: 140,
          fontWeight: 700,
          paddingTop: 10,
          textShadow:
            "0 0 4px rgba(147,197,253,0.9), 0 0 14px rgba(59,130,246,1), 0 0 30px rgba(59,130,246,0.7)",
        }}
      >
        Y
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Dancing Script", data: script, weight: 700, style: "normal" }],
    },
  );
}
