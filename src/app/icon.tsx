import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Browser-tab icon, generated at build time: a script "Y" from the neon hero
// (Dancing Script, light blue with a faint glow on navy). Same mark as apple-icon.tsx.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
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
          borderRadius: 14,
          color: "#dbeafe",
          fontFamily: "Dancing Script",
          fontSize: 52,
          fontWeight: 700,
          paddingTop: 4,
          textShadow: "0 0 6px rgba(59,130,246,0.9)",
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
