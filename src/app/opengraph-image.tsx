import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

// Gambar pratinjau saat link portfolio dibagikan (WhatsApp, LinkedIn, dll.).
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #efe9f4 0%, #dfd0ec 60%, #cdb8e0 100%)",
          color: "#260442",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 600, color: "#6d28d9" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#10b981" }} />
          {profile.availabilityText}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "6px 14px",
              border: "3px solid #7c3aed",
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 40, fontWeight: 700, color: "#3b0764" }}>{profile.role}</div>
          <div style={{ marginTop: 10, fontSize: 28, color: "#3d314a" }}>{profile.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#3d314a" }}>
          {profile.university} · {profile.location}
        </div>
      </div>
    ),
    size,
  );
}
