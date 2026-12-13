import { ImageResponse } from "next/og";

export const alt = "Mohan G.C. — Computer Engineer, Python and Django developer, coding and robotics instructor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared on social media. */
export default function OpengraphImage() {
  const corner = { position: "absolute", width: 40, height: 40, borderColor: "#8a8a93" } as const;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0b",
          color: "#f5f5f4",
          position: "relative",
        }}
      >
        <div style={{ ...corner, top: 40, left: 40, borderTop: "2px solid", borderLeft: "2px solid" }} />
        <div style={{ ...corner, top: 40, right: 40, borderTop: "2px solid", borderRight: "2px solid" }} />
        <div style={{ ...corner, bottom: 40, left: 40, borderBottom: "2px solid", borderLeft: "2px solid" }} />
        <div style={{ ...corner, bottom: 40, right: 40, borderBottom: "2px solid", borderRight: "2px solid" }} />
        <div style={{ display: "flex", fontSize: 26, color: "#8a8a93", letterSpacing: 4 }}>
          MOHANGC.COM.NP
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: -5 }}>
            Mohan G.C<span style={{ color: "#b8f36b" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#a1a1aa", marginTop: 16 }}>
            Computer Engineer · Python &amp; Django · Coding &amp; Robotics Instructor
          </div>
        </div>
      </div>
    ),
    size,
  );
}
