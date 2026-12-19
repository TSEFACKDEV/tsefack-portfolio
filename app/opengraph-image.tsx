import { ImageResponse } from "next/og";

export const alt =
  "Calvin Klein Tsefack — Fullstack Developer and Software Engineering Student, Douala, Cameroon";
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
          backgroundColor: "#05080d",
          backgroundImage:
            "radial-gradient(circle at 84% 10%, rgba(63, 224, 255, 0.14), transparent 52%), linear-gradient(to right, rgba(125, 225, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(125, 225, 255, 0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 54px 54px, 54px 54px",
          padding: "52px",
          color: "#e6f1fa",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(125, 225, 255, 0.22)",
            borderRadius: "0px",
            padding: "46px 54px",
            backgroundColor: "rgba(11, 17, 24, 0.72)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 20,
              letterSpacing: "0.02em",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 48,
                  height: 48,
                  border: "1px solid rgba(63, 224, 255, 0.5)",
                  color: "#3fe0ff",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                TCK
              </div>
              <div style={{ display: "flex", color: "#93a8bc" }}>
                Portfolio / 2026
              </div>
            </div>
            <div style={{ display: "flex", color: "#6c8196", fontSize: 18 }}>
              Douala · Cameroon · GMT+1
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 86,
                lineHeight: 0.96,
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              Calvin Klein
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 86,
                lineHeight: 1.02,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#3fe0ff",
              }}
            >
              Tsefack
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 26,
                color: "#93a8bc",
                letterSpacing: "0",
              }}
            >
              Fullstack Developer · Software Engineering Student
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(125, 225, 255, 0.18)",
              paddingTop: 22,
              fontSize: 18,
              color: "#6c8196",
              letterSpacing: "0.01em",
            }}
          >
            <div style={{ display: "flex" }}>
              TypeScript · React · Next.js · Node.js · PostgreSQL
            </div>
            <div style={{ display: "flex" }}>
              linkedin.com/in/calvin-klein-tsefack
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
