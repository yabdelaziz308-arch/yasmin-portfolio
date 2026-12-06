import { ImageResponse } from "next/og";

// iPhone/iPad home-screen icon (180×180), generated at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          backgroundImage: "radial-gradient(circle, rgba(99,102,241,0.45) 0%, rgba(16,24,40,0) 70%)",
          color: "#f8fafc",
          fontSize: 92,
          fontWeight: 700,
          fontStyle: "italic",
          fontFamily: "serif",
          textShadow: "0 0 18px rgba(165,180,252,0.8)",
        }}
      >
        YA
      </div>
    ),
    size,
  );
}
