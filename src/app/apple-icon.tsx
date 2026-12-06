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
          background: "#000",
          color: "#add8e6",
          fontSize: 92,
          fontWeight: 700,
          fontStyle: "italic",
          fontFamily: "serif",
          textShadow: "0 0 18px rgba(173,216,230,0.8)",
        }}
      >
        YA
      </div>
    ),
    size,
  );
}
