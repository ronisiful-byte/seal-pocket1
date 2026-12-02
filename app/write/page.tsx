"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { StickerIcon, STICKERS } from "@/components/Sticker";
import { FONTS, FONT_KEYS } from "@/lib/fonts";
import { LETTER_TEMPLATES } from "@/lib/templates";
import { emptyDraft, loadDraft, saveDraft } from "@/lib/draft";
import { clamp, compressPhoto, newId } from "@/lib/photos";
import type { Draft, Photo, StickerType } from "@/lib/types";

type Panel = "stickers" | "font" | null;

function TemplateIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 4h11M2.5 8h11M2.5 12h7" stroke="#33314e" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function PhotoIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 18 15" fill="none" aria-hidden="true">
      <rect x="1.2" y="1.4" width="15.6" height="12.2" rx="2" stroke="#33314e" strokeWidth="1.8" />
      <circle cx="12.6" cy="5.2" r="1.5" fill="#33314e" />
      <path d="M2.6 12 7 7.2l3 3.2 2.2-2.1 3.2 3.4" stroke="#33314e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StickerIconBtn() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 2h8.4L14 5.6V14H2Z" stroke="#33314e" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M10.4 2v3.6H14" stroke="#33314e" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function WritePage() {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const templatesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraft(loadDraft());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveDraft(draft);
  }, [draft, ready]);

  // auto-growing paper
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(380, el.scrollHeight)}px`;
  }, [draft.body, draft.font, ready]);

  // close the templates dropdown on outside click
  useEffect(() => {
    if (!templatesOpen) return;
    function onClick(event: MouseEvent) {
      if (templatesRef.current && !templatesRef.current.contains(event.target as Node)) {
        setTemplatesOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [templatesOpen]);

  const update = useCallback((patch: Partial<Draft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  function addSticker(type: StickerType) {
    setDraft((prev) => ({
      ...prev,
      stickers: [
        ...prev.stickers,
        {
          id: newId(),
          type,
          x: 24 + Math.random() * 52,
          y: 24 + Math.random() * 52,
        },
      ],
    }));
  }

  function removeSticker(id: string) {
    setDraft((prev) => ({ ...prev, stickers: prev.stickers.filter((s) => s.id !== id) }));
  }

  function startDrag(event: React.PointerEvent, id: string) {
    if (!paperRef.current) return;
    event.preventDefault();
    const rect = paperRef.current.getBoundingClientRect();
    const move = (ev: PointerEvent) => {
      const x = clamp(((ev.clientX - rect.left) / rect.width) * 100, 4, 96);
      const y = clamp(((ev.clientY - rect.top) / rect.height) * 100, 3, 97);
      setDraft((prev) => ({
        ...prev,
        stickers: prev.stickers.map((s) => (s.id === id ? { ...s, x, y } : s)),
      }));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  async function onPhotos(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    const room = 3 - draft.photos.length;
    if (room <= 0) {
      setNotice("three photos is the sweet spot — remove one to add another");
      return;
    }
    setPhotoBusy(true);
    setNotice("");
    try {
      const added: Photo[] = [];
      for (const file of files.slice(0, room)) {
        if (!file.type.startsWith("image/")) continue;
        const src = await compressPhoto(file);
        added.push({
          id: newId(),
          src,
          caption: "",
          tilt: Math.round((Math.random() * 7 - 3.5) * 10) / 10,
        });
      }
      if (added.length) {
        setDraft((prev) => ({ ...prev, photos: [...prev.photos, ...added].slice(0, 3) }));
      } else {
        setNotice("that file didn't look like a photo");
      }
    } catch {
      setNotice("couldn't read that photo — try a jpg or png");
    } finally {
      setPhotoBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-narrow px-5 pb-16">
      <TopBar backHref="/" step={1} title="Write" />

      <h1 className="mt-7 text-center text-[29px] font-extrabold tracking-tight">Write Your Letter</h1>

      {/* Toolbar */}
      <div className="relative mt-5 flex flex-wrap items-center justify-end gap-2" ref={templatesRef}>
        <button
          type="button"
          className="tool-btn"
          onClick={() => setTemplatesOpen((v) => !v)}
          data-active={templatesOpen}
        >
          <TemplateIcon /> templates
        </button>
        <button
          type="button"
          className="tool-btn"
          onClick={() => setPanel((p) => (p === "stickers" ? null : "stickers"))}
          data-active={panel === "stickers"}
          aria-label="Stickers"
          title="Stickers"
        >
          <StickerIconBtn />
        </button>
        <button
          type="button"
          className="tool-btn"
          onClick={() => fileRef.current?.click()}
          aria-label="Add photos"
          title="Add photos"
          disabled={photoBusy}
        >
          <PhotoIcon />
        </button>
        <button
          type="button"
          className="tool-btn text-[15px] font-extrabold"
          onClick={() => setPanel((p) => (p === "font" ? null : "font"))}
          data-active={panel === "font"}
          aria-label="Handwriting font"
        >
          Aa
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={onPhotos}
        />

        {templatesOpen && (
          <div className="sketch absolute right-0 top-[calc(100%+10px)] z-30 w-[248px] p-1.5">
            <p className="px-2 pb-1 pt-1 text-[11px] font-bold uppercase tracking-wider opacity-50">
              start from a note
            </p>
            {LETTER_TEMPLATES.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => {
                  update({ body: template.body });
                  setTemplatesOpen(false);
                }}
                className="block w-full rounded-lg px-2 py-1.5 text-left text-[12.5px] font-semibold leading-snug hover:bg-rose/35"
              >
                {template.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {panel === "stickers" && (
        <div className="sketch mt-3 p-3">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider opacity-50">
            tap to add · drag on the paper to move
          </p>
          <div className="grid grid-cols-8 gap-1.5">
            {STICKERS.map((sticker) => (
              <button
                key={sticker.type}
                type="button"
                onClick={() => addSticker(sticker.type)}
                className="flex aspect-square items-center justify-center rounded-lg transition-transform hover:-translate-y-0.5 hover:bg-blush/60"
                aria-label={`Add ${sticker.label} sticker`}
                title={sticker.label}
              >
                <StickerIcon type={sticker.type} size={26} />
              </button>
            ))}
          </div>
        </div>
      )}

      {panel === "font" && (
        <div className="sketch mt-3 p-3">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider opacity-50">handwriting</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {FONT_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => update({ font: key })}
                className="rounded-xl border-2 px-2 py-2 text-center transition-transform hover:-translate-y-0.5"
                style={{
                  fontFamily: FONTS[key].stack,
                  background: draft.font === key ? "#f4a4c0" : "#fffdf8",
                  borderColor: "#33314e",
                }}
                aria-pressed={draft.font === key}
              >
                <span className="block text-[19px] leading-tight">{FONTS[key].label}</span>
                <span className="block font-ui text-[10px] font-bold opacity-60">{FONTS[key].note}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {notice && <p className="mt-2 text-right text-[12px] font-semibold text-[#a52f22]">{notice}</p>}

      {/* Stacked paper */}
      <div className="paper-stack mt-6">
        <div className="paper-back" aria-hidden="true" />
        <div className="paper-front" ref={paperRef}>
          <textarea
            ref={textareaRef}
            value={draft.body}
            onChange={(event) => update({ body: event.target.value })}
            spellCheck
            aria-label="Your letter"
            placeholder="Dear someone,&#10;&#10;start writing here..."
            className="letter-input"
            style={{ fontFamily: FONTS[draft.font].stack }}
          />

          {draft.photos.length > 0 && (
            <div className="relative z-[3] flex flex-wrap items-end gap-4 px-5 pb-8 pt-1">
              {draft.photos.map((photo) => (
                <div
                  key={photo.id}
                  className="polaroid relative"
                  style={{ transform: `rotate(${photo.tilt}deg)` }}
                >
                  <img src={photo.src} alt={photo.caption || "letter photo"} />
                  <input
                    value={photo.caption}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        photos: prev.photos.map((p) =>
                          p.id === photo.id ? { ...p, caption: event.target.value } : p,
                        ),
                      }))
                    }
                    placeholder="caption..."
                    maxLength={40}
                    aria-label="Photo caption"
                    className="w-full bg-transparent px-1 pb-2 pt-1.5 text-center font-ui text-[11px] font-semibold outline-none placeholder:opacity-40"
                    style={{ fontFamily: FONTS[draft.font].stack, fontSize: 13 }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        photos: prev.photos.filter((p) => p.id !== photo.id),
                      }))
                    }
                    aria-label="Remove photo"
                    className="absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-paper text-[13px] font-bold leading-none"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="sticker-layer">
            {draft.stickers.map((sticker) => (
              <div
                key={sticker.id}
                className="sticker-item"
                style={{ left: `${sticker.x}%`, top: `${sticker.y}%` }}
                onPointerDown={(event) => startDrag(event, sticker.id)}
              >
                <StickerIcon type={sticker.type} size={36} />
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => removeSticker(sticker.id)}
                  aria-label="Remove sticker"
                  className="absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-[10px] font-bold leading-none"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-[11.5px] font-semibold leading-relaxed opacity-55">
        {draft.body.length} characters · sealed in your browser, never on a server
      </p>

      <div className="mt-4 flex justify-center">
        <button
          type="button"
          className="pill w-full max-w-[340px]"
          onClick={() => {
            saveDraft(draft);
            router.push("/customize");
          }}
        >
          Send this letter
        </button>
      </div>
    </div>
  );
}
