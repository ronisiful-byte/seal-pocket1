import type { StickerType } from "@/lib/types";
import { SealShape } from "./Seal";

export const STICKERS: { type: StickerType; label: string }[] = [
  { type: "heart", label: "heart" },
  { type: "star", label: "star" },
  { type: "butterfly", label: "butterfly" },
  { type: "flower", label: "flower" },
  { type: "sparkle", label: "sparkle" },
  { type: "bow", label: "bow" },
  { type: "smiley", label: "smiley" },
  { type: "teddy", label: "teddy" },
];

export function StickerShape({ type }: { type: StickerType }) {
  switch (type) {
    case "heart":
      return <SealShape type="heart" />;
    case "star":
      return <SealShape type="star" />;
    case "bow":
      return <SealShape type="bow" />;
    case "teddy":
      return <SealShape type="teddy" />;
    case "flower":
      return <SealShape type="lily" />;
    case "butterfly":
      return (
        <g stroke="#33314e" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M48 52C38 30 16 24 14 38c-2 13 14 20 34 18Z" fill="#cfe8f6" />
          <path d="M52 52c10-22 32-28 34-14 2 13-14 20-34 18Z" fill="#e8d8ff" />
          <path d="M48 56C36 62 22 78 32 84c10 6 18-10 16-27Z" fill="#e8d8ff" />
          <path d="M52 56c12 6 26 22 18 28-10 6-18-10-18-28Z" fill="#cfe8f6" />
          <path d="M50 46v28" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M50 44c-4-6-9-8-12-8M50 44c4-6 9-8 12-8" fill="none" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case "sparkle":
      return (
        <g stroke="#33314e" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M50 12c4 22 12 30 34 38-22 8-30 16-34 38-4-22-12-30-34-38 22-8 30-16 34-38Z" fill="#ffd75e" />
          <path d="M79 68c2 8 5 11 13 14-8 3-11 6-13 14-2-8-5-11-13-14 8-3 11-6 13-14Z" fill="#f4a4c0" />
        </g>
      );
    case "smiley":
      return (
        <g stroke="#33314e" strokeWidth="2.8" strokeLinecap="round">
          <circle cx="50" cy="50" r="35" fill="#ffd75e" />
          <circle cx="38" cy="43" r="4" fill="#33314e" stroke="none" />
          <circle cx="62" cy="43" r="4" fill="#33314e" stroke="none" />
          <path d="M34 57c4 10 12 14 16 14s12-4 16-14" fill="none" strokeWidth="3.4" />
          <circle cx="29" cy="55" r="5" fill="#f4a4c0" stroke="none" opacity="0.85" />
          <circle cx="71" cy="55" r="5" fill="#f4a4c0" stroke="none" opacity="0.85" />
        </g>
      );
    default:
      return <SealShape type="heart" />;
  }
}

export function StickerIcon({
  type,
  size = 30,
  filter = true,
}: {
  type: StickerType;
  size?: number;
  filter?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      filter={filter ? "url(#wobble)" : undefined}
    >
      <StickerShape type={type} />
    </svg>
  );
}
