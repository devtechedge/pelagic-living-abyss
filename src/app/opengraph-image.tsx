import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background: "linear-gradient(160deg, #041726 0%, #020810 45%, #010409 100%)",
          color: "#dceef5",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 60%, rgba(70,180,200,0.18), transparent 45%)" }} />
        <div style={{ position: "absolute", left: -80, bottom: -120, width: 500, height: 500, borderRadius: 9999, background: "radial-gradient(circle, rgba(116,220,224,0.16), transparent 70%)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, color: "#8ba9b8" }}>PELAGIC EXPEDITION</div>
          <div style={{ display: "flex", fontSize: 18, color: "#74dce0" }}>3,800 M BELOW SURFACE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>PELAGIC</div>
          <div style={{ display: "flex", fontSize: 34, color: "#9fc0cf" }}>The Living Abyss</div>
          <div style={{ display: "flex", fontSize: 24, color: "#8ba9b8", maxWidth: 760 }}>
            An interactive 3D deep-sea expedition through a living hydrothermal trench.
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Procedural 3D", "Interactive Field Guide", "WebGL Expedition"].map((t) => (
            <div key={t} style={{ display: "flex", padding: "10px 16px", border: "1px solid rgba(116,220,224,0.3)", color: "#b8d7e3", fontSize: 18 }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
