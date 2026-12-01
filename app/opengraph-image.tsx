import { ImageResponse } from "next/og";

export const alt = "FixIT Consul-Tech — Bookkeeping, tax and CFO services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card. Colours mirror the design tokens (navy, FixIT blue, sky). */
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
          padding: "72px 80px",
          background: "linear-gradient(160deg, #1F64A6 0%, #174A80 42%, #0D2138 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="15" fill="#FFFFFF" />
            <path d="M15 0H22L34.5 32L22 64H15A15 15 0 0 1 0 49V15A15 15 0 0 1 15 0Z" fill="#AA0000" />
            <path d="M30 0H49A15 15 0 0 1 64 15V49A15 15 0 0 1 49 64H30L42.5 32Z" fill="#1768A9" />
            <path d="M33.9 32L48.24 12H57.46L43.1 32L57.46 52H48.24Z" fill="#FFFFFF" />
          </svg>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.01em" }}>FixIT Consul-Tech</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            <span>Your books, taxes and CFO.</span>
            <span style={{ color: "#8FC1EA", marginLeft: 18 }}>Handled.</span>
          </div>
          <div style={{ fontSize: 30, color: "#C9D4E0", maxWidth: 940, lineHeight: 1.4 }}>
            Bookkeeping, tax and CFO advisory from 250+ finance experts. Trusted by 1,000+ businesses.
          </div>
        </div>
        <div style={{ display: "flex", gap: 36, fontSize: 24, color: "#E4ECF4" }}>
          {["No long-term contracts", "Dedicated accountant", "Bank-level security"].map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 12, height: 12, borderRadius: 999, background: "#5FD3AE" }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
