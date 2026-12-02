"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { Envelope } from "@/components/Envelope";
import { SEALS, Seal } from "@/components/Seal";
import { emptyDraft, loadDraft, saveDraft, saveSealed } from "@/lib/draft";
import { sealLetter } from "@/lib/crypto";
import type { Draft, LetterPayload } from "@/lib/types";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ transform: dir === "left" ? "none" : "scaleX(-1)" }}
    >
      <path
        d="M10.5 2.5 5 8l5.5 5.5"
        stroke="#33314e"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CustomizePage() {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [ready, setReady] = useState(false);
  const [showPasscode, setShowPasscode] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = loadDraft();
    setDraft(stored);
    setShowPasscode(Boolean(stored.passcode));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveDraft(draft);
  }, [draft, ready]);

  function scrollStrip(direction: -1 | 1) {
    stripRef.current?.scrollBy({ left: direction * 160, behavior: "smooth" });
  }

  async function onContinue() {
    const to = draft.to.trim() || "you";
    const passcode = showPasscode ? draft.passcode : "";
    if (passcode && passcode.length < 4) {
      setError("give the passcode at least 4 characters");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const payload: LetterPayload = {
        to,
        body: draft.body,
        font: draft.font,
        seal: draft.seal,
        stickers: draft.stickers,
        photos: draft.photos.map(({ src, caption, tilt }) => ({ src, caption, tilt })),
        createdAt: new Date().toISOString(),
      };
      const hash = await sealLetter(payload, passcode || undefined);
      saveSealed({
        hash,
        mode: passcode ? "passcode" : "key",
        createdAt: payload.createdAt,
      });
      saveDraft({ ...draft, to, passcode });
      router.push("/share");
    } catch {
      setError("couldn't seal this letter — try removing a photo or use another browser");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-narrow px-5 pb-16">
      <TopBar backHref="/write" step={2} title="Customize" />

      <h1 className="mt-7 text-center text-[27px] font-extrabold leading-tight tracking-tight">
        Customize your envelope
      </h1>
      <p className="mt-1.5 text-center text-[12.5px] font-semibold opacity-55">
        pick a seal, write their name
      </p>

      {/* Live preview */}
      <div className="mt-6 flex justify-center">
        <Envelope seal={draft.seal} label={draft.to.trim() || "someone"} width={300} />
      </div>

      {/* Seal selector */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-50">choose a seal</p>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              className="sketch sketch-12 flex h-8 w-8 items-center justify-center"
              aria-label="Previous seals"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              className="sketch sketch-12 flex h-8 w-8 items-center justify-center"
              aria-label="More seals"
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <div
          ref={stripRef}
          className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SEALS.map((seal) => {
            const selected = draft.seal === seal.key;
            return (
              <button
                key={seal.key}
                type="button"
                onClick={() => setDraft((prev) => ({ ...prev, seal: seal.key }))}
                aria-pressed={selected}
                className="sketch flex h-[74px] w-[74px] shrink-0 snap-start flex-col items-center justify-center gap-0.5 transition-transform hover:-translate-y-0.5"
                style={{ background: selected ? "#f4a4c0" : "#fffdf8" }}
              >
                <Seal type={seal.key} size={40} />
                <span className="text-[9.5px] font-bold lowercase tracking-wide opacity-70">
                  {seal.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recipient */}
      <div className="mt-6">
        <label htmlFor="recipient" className="mb-1.5 block text-[13px] font-extrabold">
          Who's this for?
        </label>
        <input
          id="recipient"
          value={draft.to}
          onChange={(event) => setDraft((prev) => ({ ...prev, to: event.target.value }))}
          placeholder="their name..."
          maxLength={32}
          autoComplete="off"
          className="sketch w-full px-4 py-3 text-[16px] font-semibold outline-none"
        />
      </div>

      {/* Passcode */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => setShowPasscode((v) => !v)}
          className="text-[12.5px] font-bold lowercase tracking-wide underline decoration-dotted underline-offset-4 opacity-65 hover:opacity-100"
          aria-expanded={showPasscode}
        >
          {showPasscode ? "− secret passcode" : "+ Add a secret passcode (optional)"}
        </button>

        {showPasscode && (
          <div className="mt-2.5">
            <input
              value={draft.passcode}
              onChange={(event) => setDraft((prev) => ({ ...prev, passcode: event.target.value }))}
              placeholder="a word only they know"
              maxLength={64}
              autoComplete="off"
              className="sketch w-full px-4 py-2.5 text-[15px] font-semibold outline-none"
            />
            <p className="mt-1.5 text-[11px] font-semibold leading-relaxed opacity-55">
              they'll need this to open the letter — send it separately, it never travels in the link.
            </p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-center text-[12.5px] font-bold text-[#a52f22]">
          {error}
        </p>
      )}

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          className="pill w-full max-w-[340px]"
          onClick={onContinue}
          disabled={busy}
        >
          {busy ? "sealing..." : "Continue"}
        </button>
      </div>

      <p className="mt-3 text-center text-[11px] font-semibold opacity-50">
        next: a private link + QR code, generated on your device
      </p>
    </div>
  );
}
