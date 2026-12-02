import type { SealKey } from "@/lib/types";
import { SealShape } from "./Seal";

interface EnvelopeProps {
  seal: SealKey;
  label?: string;
  open?: boolean;
  /** rendered width in px; the SVG keeps a 200 / 136 ratio */
  width?: number;
  className?: string;
}

/**
 * Cream paper envelope, sealed with a hand-drawn wax seal.
 * The flap is an SVG group so it can fold open in 3D.
 */
export function Envelope({ seal, label, open = false, width = 240, className = "" }: EnvelopeProps) {
  const sealSize = 40;
  return (
    <div
      className={`env-wrap relative select-none ${open ? "env-open" : ""} ${className}`}
      style={{ width }}
    >
      <svg
        viewBox="0 0 200 136"
        width="100%"
        role="img"
        aria-label={label ? `sealed letter for ${label}` : "sealed letter"}
        style={{ display: "block", overflow: "visible" }}
      >
        {/* envelope back */}
        <g filter="url(#roughEnvelope)">
          <rect x="4" y="6" width="192" height="124" rx="3" fill="#fdf6df" stroke="#33314e" strokeWidth="2.6" />
          {/* inner shadow of the pocket */}
          <path d="M10 124 100 62l90 62Z" fill="#f6ebcb" stroke="#33314e" strokeWidth="2" strokeLinejoin="round" />
          {/* side flaps */}
          <path d="M4 8 100 70 4 128" fill="#fbf1d6" stroke="#33314e" strokeWidth="2.2" strokeLinejoin="round" opacity="0.95" />
          <path d="M196 8 100 70l96 58" fill="#fbf1d6" stroke="#33314e" strokeWidth="2.2" strokeLinejoin="round" opacity="0.95" />
        </g>

        {/* closed top flap */}
        <g className="env-flap" filter="url(#roughEnvelope)">
          <path d="M4 6h192L100 76Z" fill="#fdf6df" stroke="#33314e" strokeWidth="2.6" strokeLinejoin="round" />
        </g>

        {/* wax seal sits on the flap point */}
        <g className="env-seal" filter="url(#wobble)">
          <g transform={`translate(${100 - sealSize / 2} ${62 - sealSize / 2}) scale(${sealSize / 100})`}>
            <circle cx="50" cy="50" r="46" fill="#fffdf8" opacity="0.9" />
            <SealShape type={seal} />
          </g>
        </g>

        {label && (
          <text
            x="100"
            y="112"
            textAnchor="middle"
            fontFamily="'Caveat', cursive"
            fontSize="19"
            fill="#33314e"
            opacity="0.9"
          >
            for {label}
          </text>
        )}
      </svg>
    </div>
  );
}
