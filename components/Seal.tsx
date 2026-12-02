import type { SealKey } from "@/lib/types";

export const SEALS: { key: SealKey; label: string }[] = [
  { key: "heart", label: "heart" },
  { key: "teddy", label: "teddy" },
  { key: "sunflower", label: "sunflower" },
  { key: "lily", label: "lily" },
  { key: "bow", label: "bow" },
  { key: "star", label: "star" },
];

/** Hand-drawn seal artwork drawn in a 100 x 100 box. */
export function SealShape({ type }: { type: SealKey }) {
  switch (type) {
    case "heart":
      return (
        <g stroke="#33314e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M50 85C24 66 12 49 20 33c7-14 24-17 30-4 6-13 23-10 30 4 8 16-4 33-30 52Z"
            fill="#c1392b"
          />
          <path d="M31 34c3-7 10-9 15-6" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="3.4" fill="none" />
        </g>
      );
    case "teddy":
      return (
        <g stroke="#33314e" strokeWidth="2.6" strokeLinejoin="round">
          <circle cx="24" cy="27" r="16" fill="#a9744f" />
          <circle cx="76" cy="27" r="16" fill="#a9744f" />
          <circle cx="24" cy="27" r="8" fill="#e4c9a8" strokeWidth="2" />
          <circle cx="76" cy="27" r="8" fill="#e4c9a8" strokeWidth="2" />
          <circle cx="50" cy="56" r="31" fill="#a9744f" />
          <ellipse cx="50" cy="68" rx="17" ry="13" fill="#e4c9a8" />
          <circle cx="39" cy="50" r="3.6" fill="#33314e" />
          <circle cx="61" cy="50" r="3.6" fill="#33314e" />
          <ellipse cx="50" cy="62" rx="5.4" ry="4.2" fill="#33314e" />
          <path d="M50 66v5m-6 3c2 2 4 3 6 3s4-1 6-3" fill="none" strokeWidth="2.2" />
        </g>
      );
    case "sunflower":
      return (
        <g stroke="#33314e" strokeWidth="2.4">
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="24"
              rx="8.5"
              ry="15"
              fill="#ffd75e"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
          <path d="M33 82c-9 3-17 1-21-4 7-6 17-6 25-1Z" fill="#6fcf97" />
          <path d="M67 84c9 2 17 0 21-5-7-6-17-6-25 0Z" fill="#6fcf97" />
          <circle cx="50" cy="50" r="16" fill="#a9744f" />
          <circle cx="45" cy="45" r="2.4" fill="#6d452c" stroke="none" />
          <circle cx="56" cy="48" r="2.4" fill="#6d452c" stroke="none" />
          <circle cx="49" cy="57" r="2.4" fill="#6d452c" stroke="none" />
        </g>
      );
    case "lily":
      return (
        <g stroke="#33314e" strokeWidth="2.4" strokeLinejoin="round">
          {Array.from({ length: 5 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="27"
              rx="12"
              ry="20"
              fill="#f4a4c0"
              transform={`rotate(${i * 72} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="10" fill="#ffd75e" />
          <circle cx="47" cy="48" r="1.9" fill="#33314e" stroke="none" />
          <circle cx="54" cy="50" r="1.9" fill="#33314e" stroke="none" />
          <circle cx="50" cy="55" r="1.9" fill="#33314e" stroke="none" />
        </g>
      );
    case "bow":
      return (
        <g stroke="#33314e" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M50 52 22 32c-6-4-8 12 0 18 7 6 21 6 28 2Z" fill="#ff8f5a" />
          <path d="M50 52 78 32c6-4 8 12 0 18-7 6-21 6-28 2Z" fill="#ff8f5a" />
          <path d="M46 56 34 84c-2 4 8 5 11 1l7-22Z" fill="#ff8f5a" />
          <path d="M54 56 66 84c2 4-8 5-11 1l-7-22Z" fill="#ff8f5a" />
          <ellipse cx="50" cy="53" rx="9" ry="8" fill="#ffb08a" />
        </g>
      );
    case "star":
    default:
      return (
        <g stroke="#33314e" strokeWidth="2.8" strokeLinejoin="round">
          <path
            d="M50 14 60 40l27 2-21 17 7 26-23-14-23 14 7-26-21-17 27-2Z"
            fill="#ffd75e"
          />
          <path d="M42 44c3-5 8-7 12-6" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3.2" fill="none" />
        </g>
      );
  }
}

export function Seal({
  type,
  size = 44,
  className,
}: {
  type: SealKey;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      filter="url(#wobble)"
    >
      <SealShape type={type} />
    </svg>
  );
}
