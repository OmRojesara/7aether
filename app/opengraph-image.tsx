import { ImageResponse } from "next/og";

export const alt = "7Aether — Web Design & Development Studio, Ahmedabad";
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
          justifyContent: "center",
          padding: "80px",
          background: "#efefef",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <svg width="110" height="120" viewBox="0 0 95 104">
            <g stroke="#100f0f" fill="#c4f13f" strokeWidth="2.15" strokeLinejoin="round">
              <path d="M90 9Q94 10 91 15L40 98Q37 103 32 102Q30 102 31 97L38 32Q38 26 44 24Z" />
              <path d="M4 1.4L89 2.3Q94 2.4 93.7 7Q94 10.7 90 12L22 32Q18 33 16 29L1.8 5Q0 1.4 4 1.4Z" />
            </g>
          </svg>
          <div style={{ fontSize: 84, fontWeight: 700 }}>aether</div>
        </div>
        <div style={{ marginTop: "48px", fontSize: 44, lineHeight: 1.2 }}>
          Web Design &amp; Development Studio
        </div>
        <div style={{ marginTop: "16px", fontSize: 30, color: "#444444" }}>
          Ahmedabad, India — 7aether.com
        </div>
      </div>
    ),
    size,
  );
}
