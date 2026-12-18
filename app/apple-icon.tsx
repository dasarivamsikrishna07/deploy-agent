import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

// Same mark as icon.svg: a night-blue tile with an alpenglow-lit peak, matching the portfolio.
export default function AppleIcon() {
  return new ImageResponse(
    <svg fill="none" height="180" viewBox="0 0 64 64" width="180" xmlns="http://www.w3.org/2000/svg">
      <rect fill="#0a1120" height="64" width="64" />
      <path d="M6 50 24 22l7 10 6-8 21 26H6Z" fill="#2c3a5c" />
      <path d="M24 22 18.5 30.5l3.5-1.5 2.5 2.5 3-3.5L24 22Zm13 2-3.6 4.7 2.6-.7 1.8 1.8 2.2-2.4L37 24Z" fill="#f4bba3" />
      <path d="M6 50h52" stroke="#eef2f7" strokeLinecap="round" strokeWidth="3" />
    </svg>,
    size,
  );
}
