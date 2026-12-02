"use client";

import { useRouter } from "next/navigation";

function BackArrow() {
  return (
    <svg width="17" height="14" viewBox="0 0 17 14" fill="none" aria-hidden="true" filter="url(#wobble)">
      <path
        d="M16 7H2m0 0 5.4-5.2M2 7l5.4 5.2"
        stroke="#33314e"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TopBar({
  backHref,
  step,
  title,
}: {
  backHref: string;
  step: 1 | 2 | 3;
  title: string;
}) {
  const router = useRouter();
  return (
    <div className="flex items-center justify-between gap-3 pt-5">
      <button
        type="button"
        onClick={() => router.push(backHref)}
        className="inline-flex items-center gap-1.5 px-2 py-1 text-[15px] font-bold lowercase tracking-wide transition-transform hover:-translate-x-0.5"
      >
        <span className="inline-block -scale-x-100">
          <BackArrow />
        </span>
        back
      </button>

      <div className="sketch flex items-center gap-2.5 px-3 py-1.5">
        <span className="text-[11px] font-bold leading-tight sm:text-[13px]">
          Step {step} of 3 · {title}
        </span>
        <span className="flex items-center gap-1.5">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`dot ${n <= step ? "dot-on" : ""}`} />
          ))}
        </span>
      </div>
    </div>
  );
}
