import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.fullName} — ${profile.professionalTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#10110F",
          padding: "64px 72px",
          color: "#F5F5F0",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -160,
            width: 460,
            height: 460,
            borderRadius: 999,
            backgroundColor: "#C5FF45",
            opacity: 0.07,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 160,
            bottom: -200,
            width: 380,
            height: 380,
            borderRadius: 999,
            backgroundColor: "#A78BFA",
            opacity: 0.08,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              backgroundColor: "#C5FF45",
              color: "#10110F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            {profile.initials}
          </div>
          <span
            style={{
              fontSize: 18,
              letterSpacing: 4,
              color: "#92958D",
            }}
          >
            PORTFOLIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -3,
            }}
          >
            {profile.fullName}
          </span>
          <span style={{ marginTop: 20, fontSize: 24, color: "#C5FF45" }}>
            {profile.titles.join("   ·   ")}
          </span>
          <span
            style={{
              marginTop: 24,
              fontSize: 32,
              lineHeight: 1.25,
              color: "#C9CCC4",
              maxWidth: 900,
            }}
          >
            {profile.headline}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#92958D",
          }}
        >
          <span>
            {profile.links.github.username
              ? `github.com/${profile.links.github.username}`
              : "Full-stack developer"}
          </span>
          <span>Full-stack · Creative · AI</span>
        </div>
      </div>
    ),
    size,
  );
}
