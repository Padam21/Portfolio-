import { ImageResponse } from "next/og";

export const alt = "Padam Gohel — Multimedia Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG card rendered from code — same tokens as the site, no binary assets. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0d0b09",
        color: "#ece6da",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 60,
          width: 320,
          height: 320,
          borderRadius: "50%",
          border: "1px dashed #6f6a65",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 38% 32%, #ece6da 0%, #b9b0a2 45%, #7a736a 80%, #55504a 100%)",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 300,
          fontSize: 92,
          letterSpacing: "0.18em",
          display: "flex",
        }}
      >
        PADAM GOHEL
      </div>
      <div
        style={{
          marginTop: 18,
          fontSize: 26,
          letterSpacing: "0.5em",
          color: "#a8a199",
          display: "flex",
        }}
      >
        MULTIMEDIA DESIGNER
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 42,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#a34040",
          display: "flex",
        }}
      />
    </div>,
    size,
  );
}
