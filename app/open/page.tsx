"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Envelope } from "@/components/Envelope";
import { StickerIcon } from "@/components/Sticker";
import { FONTS } from "@/lib/fonts";
import { openLetter, parseLetterHash, type LinkMeta } from "@/lib/crypto";
import type { LetterPayload } from "@/lib/types";

export default function OpenPage() {
  const router = useRouter();
  const [meta, setMeta] = useState<LinkMeta | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [letter, setLetter] = useState<LetterPayload | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      setInvalid(true);
      return;
    }
    try {
      setMeta(parseLetterHash(hash));
    } catch {
      setInvalid(true);
    }
  }, []);

  async function unlock() {
    setBusy(true);
    setError("");
    try {
      const payload = await openLetter(
        window.location.hash,
        meta?.mode === "passcode" ? passcode : undefined,
      );
      setLetter(payload);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message === "wrong-passcode") {
        setError("that passcode doesn't match this letter.");
      } else if (message === "passcode-required") {
        setError("this letter needs its passcode.");
      } else {
        setError("this link looks incomplete — ask for a fresh one.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-narrow flex-col items-center px-5 py-8">
      <button
        type="button"
        onClick={() => router.push("/")}
        className="text-[12px] font-bold lowercase tracking-[0.14em] opacity-55 hover:opacity-90"
      >
        some things you can't just text
      </button>

      {invalid ? (
        <div className="sketch mt-12 w-full px-6 py-10 text-center">
          <h1 className="text-[23px] font-extrabold">this envelope is empty</h1>
          <p className="mt-2 text-[13.5px] font-semibold leading-relaxed opacity-70">
            The link seems to be incomplete. Ask the sender for a fresh one — or write your own letter
            in the meantime.
          </p>
          <button type="button" className="pill mt-6" onClick={() => router.push("/write")}>
            Write a letter
          </button>
        </div>
      ) : letter ? (
        <LetterView letter={letter} onWrite={() => router.push("/write")} />
      ) : (
        <>
          <div className={`mt-10 transition-transform duration-700 ${busy ? "scale-[0.99]" : ""}`}>
            <Envelope seal={meta?.seal ?? "heart"} label={meta?.to || "you"} width={286} />
          </div>

          <h1 className="mt-8 text-center text-[25px] font-extrabold tracking-tight">
            you've got a letter
          </h1>
          <p className="mt-1.5 max-w-[300px] text-center text-[13px] font-semibold leading-relaxed opacity-60">
            {meta?.to ? `someone wrote this for ${meta.to}.` : "someone wrote this for you."} it was
            sealed on their device.
          </p>

          {meta?.mode === "passcode" && (
            <div className="mt-6 w-full max-w-[300px]">
              <label htmlFor="passcode" className="mb-1.5 block text-[12px] font-extrabold lowercase tracking-wide">
                secret passcode
              </label>
              <input
                id="passcode"
                type="password"
                value={passcode}
                onChange={(event) => setPasscode(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") unlock();
                }}
                placeholder="the word they told you"
                autoComplete="off"
                className="sketch w-full px-4 py-2.5 text-[15px] font-semibold outline-none"
              />
            </div>
          )}

          {error && (
            <p role="alert" className="mt-3 text-center text-[12.5px] font-bold text-[#a52f22]">
              {error}
            </p>
          )}

          <button
            type="button"
            className="pill mt-6 min-w-[180px]"
            onClick={unlock}
            disabled={busy || (meta?.mode === "passcode" && passcode.length === 0)}
          >
            {busy ? "opening..." : meta?.mode === "passcode" ? "Unlock letter" : "Open"}
          </button>

          <p className="mt-4 text-center text-[10.5px] font-semibold opacity-45">
            decrypted in your browser only
          </p>
        </>
      )}

      <footer className="mt-auto pt-12 text-center text-[10.5px] font-semibold lowercase opacity-45">
        made with love · 100% free · write your own at the link in the letter
      </footer>
    </div>
  );
}

function LetterView({ letter, onWrite }: { letter: LetterPayload; onWrite: () => void }) {
  const font = FONTS[letter.font] ?? FONTS.dancing;
  return (
    <>
      <div className="mt-6">
        <Envelope seal={letter.seal} label={letter.to} width={230} open />
      </div>

      <article
        className="sketch relative mt-5 w-full px-5 pb-6 pt-6 shadow-[5px_9px_0_rgba(51,49,78,0.1)] sm:px-7"
        style={{ transform: "rotate(-0.5deg)", background: "#fffdf8" }}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] opacity-45">
            for {letter.to}
          </span>
          <span className="text-[10.5px] font-semibold opacity-40">
            {new Date(letter.createdAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="letter-body" style={{ fontFamily: font.stack }}>
          {letter.body}
        </div>

        {letter.photos.length > 0 && (
          <div className="mt-6 flex flex-wrap items-start gap-4">
            {letter.photos.map((photo, index) => (
              <figure
                key={`${index}-${photo.src.slice(-12)}`}
                className="polaroid relative"
                style={{ transform: `rotate(${photo.tilt}deg)` }}
              >
                <img src={photo.src} alt={photo.caption || "a photo tucked in the letter"} />
                {photo.caption && (
                  <figcaption
                    className="px-1 pb-2 pt-1.5 text-center"
                    style={{ fontFamily: font.stack, fontSize: 14 }}
                  >
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {letter.stickers.map((sticker) => (
          <span
            key={sticker.id}
            className="pointer-events-none absolute"
            style={{
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              transform: "translate(-50%, -50%) rotate(-6deg)",
            }}
          >
            <StickerIcon type={sticker.type} size={34} />
          </span>
        ))}

        <div className="mt-7 flex justify-center">
          <button type="button" className="pill pill-small" onClick={onWrite}>
            Write your own letter
          </button>
        </div>
      </article>
    </>
  );
}
