import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "EA-Folks — Aligning Business Vision with Enterprise Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const mark = await readFile(path.join(process.cwd(), "public/assets/mark-white.png"));
  const src = `data:image/png;base64,${mark.toString("base64")}`;
  const layers = ["Business Strategy", "Capabilities & Processes", "Data & Information", "Applications", "Technology", "Security & Governance"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#050c17",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          padding: 70,
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} width={96} height={64} alt="" />
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 1 }}>EA-Folks</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 20, color: "#5fe1d1", letterSpacing: 4, textTransform: "uppercase" }}>Enterprise Architecture Consulting</div>
            <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.05, marginTop: 18 }}>Aligning Business Vision with Enterprise Technology.</div>
          </div>
          <div style={{ fontSize: 22, color: "#9fb1c7" }}>Banking · Telecom · CSPs · Government — Islamabad, Pakistan</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", marginLeft: 50, gap: 14, flex: 1 }}>
          {layers.map((l, i) => (
            <div
              key={l}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "16px 22px",
                borderRadius: 10,
                border: `1px solid ${i === 0 ? "#5fe1d1" : "rgba(127,186,234,0.35)"}`,
                background: i === 0 ? "rgba(22,115,189,0.45)" : "rgba(15,36,64,0.85)",
                fontSize: 22,
                color: i === 0 ? "#fff" : "#c9d5e3",
                marginLeft: i * 10,
              }}
            >
              <span style={{ color: "#6f86a3", fontSize: 16, marginRight: 14 }}>{`L${i}`}</span>
              {l}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
