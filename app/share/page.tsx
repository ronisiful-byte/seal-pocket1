"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QRCodeCanvas } from "qrcode.react";
import { TopBar } from "@/components/TopBar";
import { Envelope } from "@/components/Envelope";
import { clearDraft, clearSealed, loadDraft, loadSealed } from "@/lib/draft";
import type { Draft, SealedLetter } from "@/lib/types";

const QR_SAFE_LENGTH = 2400;

function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.2" y="5.2" width="8.6" height="8.6" rx="1.6" stroke="#33314e" strokeWidth="1.8" />
      <path d="M10.6 3.4H3.6a1.4 1.4 0 0 0-1.4 1.4v7" stroke="#33314e" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function SharePage() {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [sealed, setSealed] = useState<SealedLetter | null>(null);
  const [fullLink, setFullLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [missing, setMissing] = useState(false);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const storedDraft = loadDraft();
    const storedSealed = loadSealed();
    setDraft(storedDraft);
    if (!storedSealed) {
      setMissing(true);
      return;
    }
    setSealed(storedSealed);
    setFullLink(`${window.location.origin}/open${storedSealed.hash}`);
  }, []);

  useEffect(() => {
    return () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
    };
  }, []);

  async function copyLink() {
    if (!fullLink) return;
    try {
      await navigator.clipboard.writeText(fullLink);
    } catch {
      const field = document.getElementById("letter-link") as HTMLInputElement | null;
      if (field) {
        field.focus();
        field.select();
        document.execCommand("copy");
      }
    }
    setCopied(true);
    if (copiedTimer.current) clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(false), 1900);
  }

  function downloadQr() {
    const canvas = document.getElementById("letter-qr") as HTMLCanvasElement | null;
    if (!canvas) return;
    const link = document.createElement("a");
    const name = (draft?.to || "letter").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "letter";
    link.download = `letter-for-${name}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function startOver() {
    clearDraft();
    clearSealed();
    router.push("/write");
  }

  const qrTooBig = fullLink.length > QR_SAFE_LENGTH;
  const passcodeMode = sealed?.mode === "passcode";

  if (missing) {
    return (
      <div className="mx-auto w-full max-w-narrow px-5 pb-16">
        <TopBar backHref="/write" step={3} title="Share" />
        <div className="sketch mt-10 px-6 py-10 text-center">
          <h1 className="text-[23px] font-extrabold">nothing sealed yet</h1>
          <p className="mt-2 text-[13.5px] font-semibold leading-relaxed opacity-70">
            Your letter needs to be written and sealed first — then the link and QR code appear here.
          </p>
          <button type="button" className="pill mt-6" onClick={() => router.push("/write")}>
            Write a letter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-narrow px-5 pb-16">
      <TopBar backHref="/customize" step={3} title="Share" />

      <h1 className="mt-7 text-center text-[27px] font-extrabold leading-tight tracking-tight">
        Your letter is sealed
      </h1>
      <p className="mt-1.5 text-center text-[12.5px] font-semibold opacity-55">
        encrypted on your device · nothing was uploaded
      </p>

      <div className="mt-6 flex flex-col items-center">
        <Envelope seal={draft?.seal ?? "heart"} label={draft?.to || "you"} width={268} />
      </div>

      {/* Link + QR card */}
      <div className="sketch mt-7 px-4 py-5 sm:px-6">
        {!qrTooBig ? (
          <div className="mx-auto w-fit rounded-xl border-2 border-ink bg-paper p-3">
            <QRCodeCanvas
              id="letter-qr"
              value={fullLink || "https://example.com"}
              size={192}
              bgColor="#fffdf8"
              fgColor="#33314e"
              level="L"
              marginSize={2}
            />
          </div>
        ) : (
          <div className="mx-auto max-w-[240px] rounded-xl border-2 border-dashed border-ink/40 px-4 py-6 text-center">
            <p className="text-[12px] font-bold leading-relaxed opacity-70">
              this letter is a little too big for a QR code (photos do that) — the link below still
              works perfectly.
            </p>
          </div>
        )}

        <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.16em] opacity-45">
          scan me or send the link
        </p>

        <input
          id="letter-link"
          readOnly
          value={fullLink}
          onFocus={(event) => event.currentTarget.select()}
          aria-label="Your private letter link"
          className="sketch mt-2.5 w-full bg-paper px-3 py-2.5 font-mono text-[11.5px] outline-none"
        />

        <button
          type="button"
          onClick={copyLink}
          className="pill mt-3 w-full"
          aria-live="polite"
        >
          <CopyIcon />
          {copied ? "Copied! ✓" : "Copy link"}
        </button>

        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <button type="button" onClick={downloadQr} className="tool-btn justify-center py-2.5" disabled={qrTooBig}>
            Download QR
          </button>
          <button
            type="button"
            onClick={() => sealed && window.open(`/open${sealed.hash}`, "_blank", "noopener")}
            className="tool-btn justify-center py-2.5"
          >
            Preview letter
          </button>
        </div>

        <button
          type="button"
          onClick={startOver}
          className="mt-4 w-full text-center text-[12.5px] font-bold lowercase tracking-wide underline decoration-dotted underline-offset-4 opacity-60 hover:opacity-100"
        >
          Write another letter
        </button>
      </div>

      {passcodeMode && (
        <div className="sketch mt-4 px-4 py-3">
          <p className="text-[12px] font-bold leading-relaxed opacity-75">
            🔒 this letter is passcode-locked. send the passcode in a separate message — it is never
            part of the link.
          </p>
        </div>
      )}

      <p className="mx-auto mt-5 max-w-[380px] text-center text-[11px] font-semibold leading-relaxed opacity-50">
        the link contains the decryption key, so only share it with the person it's for. we can't read
        it, and we can't recover it.
      </p>
    </div>
  );
}
