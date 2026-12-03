import { ImageResponse } from "next/og";

export const alt = "Owlsey — custom software development studio in Surat, India";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const dynamic = "force-static";

/* owlsey. wordmark for a blue surface (white letters, white eye and full
   stop, coloured triangles) and the owl-eye "o",
   generated from temp/logo-work/final.json. */
const LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yIDYgNjc5IDIxMCIgd2lkdGg9IjY3OSIgaGVpZ2h0PSIyMTAiPjx0aXRsZT5Pd2xzZXk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0wLDExMGMwLC0yNy43MTE4NyAyMS42NzcyNCwtNTAuMzYwNzQgNDksLTUxLjkxNDkxbDAsMjMuMDY4MmMtMTQuNjA2NjcsMS41MDExOSAtMjYsMTMuODQzNDIgLTI2LDI4Ljg0NjcxYzAsMTYuMDE2MjYgMTIuOTgzNzQsMjkgMjksMjljMTYuMDE2MjYsMCAyOSwtMTIuOTgzNzQgMjksLTI5YzAsLTE1LjAwMzI5IC0xMS4zOTMzMywtMjcuMzQ1NTIgLTI2LC0yOC44NDY3MXYtMjMuMDY4MmMyNy4zMjI3NiwxLjU1NDE3IDQ5LDI0LjIwMzA0IDQ5LDUxLjkxNDkxYzAsMjguNzE4ODEgLTIzLjI4MTE5LDUyIC01Miw1MmMtMjguNzE4ODEsMCAtNTIsLTIzLjI4MTE5IC01MiwtNTJ6TTExNiwxMTUuODJ2LTQuOGwyMiwwdjQuOGMwLDEzLjM1NDI1IDEwLjgyNTc1LDI0LjE4IDI0LjE4LDI0LjE4YzEzLjM1NDI1LDAgMjQuMTgsLTEwLjgyNTc1IDI0LjE4LC0yNC4xOHYtNTUuODJsMjIsMjJ2MzMuODJjMCwxMy4zNTQyNSAxMC44MjU3NSwyNC4xOCAyNC4xOCwyNC4xOGMxMy4zNTQyNSwwIDI0LjE4LC0xMC44MjU3NSAyNC4xOCwtMjQuMTh2LTQuOGwyMiwwdjQuOGMwLDI1LjUwNDUxIC0yMC42NzU0OSw0Ni4xOCAtNDYuMTgsNDYuMThjLTE0LjA5MTg2LDAgLTI2LjcwOTUsLTYuMzExODggLTM1LjE4LC0xNi4yNjI3Yy04LjQ3MDUsOS45NTA4MyAtMjEuMDg4MTQsMTYuMjYyNyAtMzUuMTgsMTYuMjYyN2MtMjUuNTA0NTEsMCAtNDYuMTgsLTIwLjY3NTQ5IC00Ni4xOCwtNDYuMTh6TTI1Ni43MiwxMDUuMDJ2LTQ1LjAyaDIydjQ1LjAyek0xMTYsMTA1LjAydi00NS4wMmgyMnY0NS4wMnpNMjkyLjcyLDE2MHYtMTUwbDIyLDIydjEyOHpNMzI3LjcyLDkwLjVjMCwtMTYuODQ0NjggMTMuNjU1MzIsLTMwLjUgMzAuNSwtMzAuNWMzLjQxNTk4LDAgNi43MDA4MSwwLjU2MTU3IDkuNzY3MTgsMS41OTc0NGwtMC4wMDI2NSwwLjAwNzg1bC0yLjQwMzA3LDI0LjY0MjI5Yy0xLjQ3MDAzLC0yLjUzOTMyIC00LjIxNjI1LC00LjI0NzU4IC03LjM2MTQ1LC00LjI0NzU4Yy00LjY5NDQyLDAgLTguNSwzLjgwNTU4IC04LjUsOC41YzAsMy42MzgzNyAyLjI4NTk3LDYuNzQyODIgNS41LDcuOTU1NDV2MjIuMzk4ODhjLTE1LjQzNjU5LC0xLjUwNzA3IC0yNy41LC0xNC41MjE5MiAtMjcuNSwtMzAuMzU0MzN6TTM2MS4yMiw5OS4xNDU2N2MxNS40MzY1OSwxLjUwNzA3IDI3LjUsMTQuNTIxOTIgMjcuNSwzMC4zNTQzM2MwLDE2Ljg0NDY4IC0xMy42NTUzMiwzMC41IC0zMC41LDMwLjVjLTExLjI4ODI2LDAgLTIxLjE0NDIyLC02LjEzMjM5IC0yNi40MTgxNywtMTUuMjQ3NDZsMTkuMDU1NzMsLTExLjAwMTgzYzEuNDY5NzksMi41NDAyNyA0LjIxNjUzLDQuMjQ5MjkgNy4zNjI0NCw0LjI0OTI5YzQuNjk0NDIsMCA4LjUsLTMuODA1NTggOC41LC04LjVjMCwtMy42MzgzNyAtMi4yODU5NywtNi43NDI4MiAtNS41LC03Ljk1NTQ1ek00MDAuNzIsMTEwYzAsLTI4LjcxODgxIDIzLjI4MTE5LC01MiA1MiwtNTJjMjguNzE4ODEsMCA1MiwyMy4yODExOSA1Miw1MmMwLDMuNzA3OTkgLTAuMzg4MTEsNy4zMjUzMyAtMS4xMjU5MSwxMC44MTM2MmMtMC4wMTMxNSwwLjA2MjE3IC0wLjAyNjQxLDAuMTI0MjkgLTAuMDM5NzgsMC4xODYzOGgtNzAuODM0MzFsMTkuOCwtMjBoMjcuNzc2MzRjLTMuNzg2NzYsLTExLjYxMDQxIC0xNC43MDE4MSwtMjAgLTI3LjU3NjM0LC0yMGMtMTYuMDE2MjYsMCAtMjksMTIuOTgzNzQgLTI5LDI5YzAsMTYuMDE2MjYgMTIuOTgzNzQsMjkgMjksMjljNi4wMDc4NSwwIDExLjU4OSwtMS44MjY5MSAxNi4yMTgyMywtNC45NTU0OGwxMi44NjI3MywxOS4wNjk3OWMtOC4zMDA2OCw1LjYwOTg3IC0xOC4zMDgyNyw4Ljg4NTcgLTI5LjA4MDk3LDguODg1N2MtMjguNzE4ODEsMCAtNTIsLTIzLjI4MTE5IC01MiwtNTJ6TTUyMC43MiwxMDUuMDJ2LTQ1LjAyaDIydjQ1LjAyek01NDIuODU4ODYsMTExLjAyYzEuNTEyMzMsMTYuMjU1MzEgMTUuMTkwNzMsMjguOTggMzEuODQxMTQsMjguOThjMTYuNjUwNDEsMCAzMC4zMjg4MSwtMTIuNzI0NjkgMzEuODQxMTQsLTI4Ljk4bDIyLjEzODg2LDB2NDljMCwyOS44MTIzMyAtMjQuMTY3NjcsNTMuOTggLTUzLjk4LDUzLjk4Yy0yOS44MTIzMywwIC01My45OCwtMjQuMTY3NjcgLTUzLjk4LC01My45OGgyMmMwLDE3LjY2MjA3IDE0LjMxNzkzLDMxLjk4IDMxLjk4LDMxLjk4YzE3LjY2MjA3LDAgMzEuOTgsLTE0LjMxNzkzIDMxLjk4LC0zMS45OHYtOC41MDg1N2MtOC45NTA4OCw2LjU5Mjc3IC0yMC4wMTA0OCwxMC40ODg1NyAtMzEuOTgsMTAuNDg4NTdjLTI4LjgwNTY2LDAgLTUyLjM0MTQyLC0yMi41NjMwOCAtNTMuODk4MDQsLTUwLjk4ek02MDYuNjgsMTA1LjAydi00NS4wMmwyMiwyMnYyMy4wMnoiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik01Miw4OGMxMi4xNTAyNiwwIDIyLDkuODQ5NzQgMjIsMjJoLTIyeiIvPjxwYXRoIGZpbGw9IiMwMGNhZmUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE4Ni4zNiw2MGgyMnYyMnoiLz48cGF0aCBmaWxsPSIjMDBlYTZlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yOTIuNzIsMTBoMjJ2MjJ6Ii8+PHBhdGggZmlsbD0iI2ZkYjUwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMzY3Ljk4NzE4LDYxLjU5NzQ0YzcuMDY2NTgsMi4zODcxOSAxMi45NzMwMSw3LjI5MzMgMTYuNjUwOTksMTMuNjUwMDJsLTE5LjA1NTczLDExLjAwMTgzYy0wLjAwMDMzLC0wLjAwMDU3IC0wLjAwMDY2LC0wLjAwMTE0IC0wLjAwMDk5LC0wLjAwMTcxbDIuNDAzMDcsLTI0LjY0MjI5eiIvPjxwYXRoIGZpbGw9IiNmZDJkMDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQzMi43MiwxMDFoMTkuOGwtMTkuOCwyMHoiLz48cGF0aCBmaWxsPSIjZmMwMGI4IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik02MDYuNjgsNjBoMjJ2MjJ6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNjM4LjY4LDE0MS45NmMwLC05Ljk2MzIyIDguMDc2NzgsLTE4LjA0IDE4LjA0LC0xOC4wNGM5Ljk2MzIyLDAgMTguMDQsOC4wNzY3OCAxOC4wNCwxOC4wNGMwLDkuOTYzMjIgLTguMDc2NzgsMTguMDQgLTE4LjA0LDE4LjA0Yy05Ljk2MzIyLDAgLTE4LjA0LC04LjA3Njc4IC0xOC4wNCwtMTguMDR6TTY2My4wMzQsMTMxLjMxNjRjLTIuMzkxMTcsMCAtNC4zMjk2LDEuOTM4NDMgLTQuMzI5Niw0LjMyOTZjMCwyLjM5MTE3IDEuOTM4NDMsNC4zMjk2IDQuMzI5Niw0LjMyOTZjMi4zOTExNywwIDQuMzI5NiwtMS45Mzg0MyA0LjMyOTYsLTQuMzI5NmMwLC0yLjM5MTE3IC0xLjkzODQzLC00LjMyOTYgLTQuMzI5NiwtNC4zMjk2eiIvPjwvc3ZnPg==";
const O_PATH = "M0,110c0,-27.71187 21.67724,-50.36074 49,-51.91491l0,23.0682c-14.60667,1.50119 -26,13.84342 -26,28.84671c0,16.01626 12.98374,29 29,29c16.01626,0 29,-12.98374 29,-29c0,-15.00329 -11.39333,-27.34552 -26,-28.84671v-23.0682c27.32276,1.55417 49,24.20304 49,51.91491c0,28.71881 -23.28119,52 -52,52c-28.71881,0 -52,-23.28119 -52,-52z";

const FACTS = ["Surat, India", "Building since 2020", "28+ projects delivered", "Code & IP are yours"];

/** Share card in the site's own look: brand blue, the wordmark, the home
    page H1 and confirmed facts only. */
export default async function Image() {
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
          position: "relative",
          overflow: "hidden",
          background: "#103cfd",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 55%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Large owl-eye "o", cropped by the right edge. */}
        <svg
          width="560"
          height="560"
          viewBox="-2 56 108 108"
          style={{ position: "absolute", right: "-150px", bottom: "-120px", opacity: 0.12 }}
        >
          <path d={O_PATH} fill="#ffffff" />
        </svg>

        <img src={LOGO} width={290} height={90} alt="" />

        <div style={{ display: "flex", flexDirection: "column", gap: "28px", maxWidth: "860px" }}>
          <div style={{ display: "flex", fontSize: "76px", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Custom Software Development Studio
          </div>
          <div style={{ display: "flex", fontSize: "28px", lineHeight: 1.4, color: "rgba(255,255,255,0.86)" }}>
            Web apps, mobile apps and internal tools for growing businesses — with a free discovery and a fixed estimate.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "28px",
            borderTop: "1px dashed rgba(255,255,255,0.45)",
            fontSize: "22px",
          }}
        >
          <div style={{ display: "flex", gap: "28px", color: "rgba(255,255,255,0.86)" }}>
            {FACTS.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
          <span style={{ fontWeight: 600 }}>owlsey.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
