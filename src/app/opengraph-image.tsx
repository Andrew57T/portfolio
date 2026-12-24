import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const alt = `${profile.name}, Software Engineering at McGill`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fbfaf7",
          color: "#16191d",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#5b6470" }}>Software Engineering · McGill</div>
          <div style={{ fontSize: 88, fontWeight: 700, marginTop: 12 }}>{profile.name}</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {projects.map((p) => (
            <div
              key={p.slug}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                border: "2px solid #e3e1db",
                borderRadius: 16,
                padding: 20,
                background: "#ffffff",
              }}
            >
              <div style={{ fontSize: 22, color: "#1f5fd6", fontWeight: 700 }}>{`Step ${p.step}`}</div>
              <div style={{ fontSize: 26, marginTop: 8 }}>{p.title}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
