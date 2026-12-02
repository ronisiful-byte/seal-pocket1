"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Envelope } from "@/components/Envelope";
import { StickerIcon } from "@/components/Sticker";
import { Seal } from "@/components/Seal";
import type { StickerType } from "@/lib/types";
import { LETTER_TEMPLATES, templateById } from "@/lib/templates";
import { emptyDraft, saveDraft } from "@/lib/draft";

const IDEAS: { title: string; bg: string; icon: StickerType; template: string }[] = [
  { title: 'A random "Thinking of you"', bg: "#ffd75e", icon: "heart", template: "thinking" },
  { title: "A birthday letter", bg: "#cfe8f6", icon: "star", template: "birthday" },
  { title: "Mother’s Day", bg: "#e8d8ff", icon: "flower", template: "mothers" },
  { title: "To ur childhood best friends", bg: "#d7f5e5", icon: "smiley", template: "friends" },
  { title: "Will You Be My Valentine?", bg: "#ffd8c2", icon: "heart", template: "valentine" },
  { title: "Missing you", bg: "#e8d8ff", icon: "butterfly", template: "missing" },
  { title: "Sending a digital hug", bg: "#cfe8f6", icon: "sparkle", template: "hug" },
  { title: "Memory Time Capsule", bg: "#ffd75e", icon: "teddy", template: "capsule" },
];

const STEPS = [
  { n: 1, label: "Write your letter" },
  { n: 2, label: "Customize it" },
  { n: 3, label: "Get a unique encrypted link & QR" },
  { n: 4, label: "Send it to a loved one (100% free)" },
];

const FAQS = [
  {
    q: "What can I even write a letter about?",
    a: "Anything. A random Tuesday. A thank you you never said out loud. The fact that you still think about that one summer. It doesn't need a reason — that's sort of the point.",
  },
  {
    q: "Is my letter private?",
    a: "Yes. Your letter is compressed and encrypted right in your browser with AES-256-GCM before it becomes a link. There is no server, no database and no account — the link itself is the key, so only the person you send it to can read it.",
  },
  {
    q: "Does it have to be a love letter?",
    a: "Not even slightly. Most letters are for friends, parents, siblings, old roommates and future selves. If you'd text them something too big for a text, write it here instead.",
  },
  {
    q: "Do I need to make an account?",
    a: "No. No sign-up, no email, no password to remember (unless you add your own secret passcode to the letter). Open the page, write, send.",
  },
  {
    q: "Does it cost something?",
    a: "It's 100% free. No checkout, no stamp, no upsell at the end. The link and QR code are yours the moment your letter is sealed.",
  },
  {
    q: "How does the person receive it?",
    a: "You get a unique private link and a scannable QR code. Send the link in a text, drop the QR into a card, or print it. They tap, the envelope opens, your handwriting unfolds. That's it.",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);

  function startIdea(templateId: string) {
    const template = templateById(templateId);
    const draft = emptyDraft();
    if (template) draft.body = template.body;
    saveDraft(draft);
    router.push("/write");
  }

  return (
    <div className="mx-auto w-full max-w-page px-5">
      {/* Hero */}
      <header className="flex min-h-[100dvh] flex-col items-center justify-center py-10 text-center">
        <span className="mb-7 inline-block text-[11px] font-bold uppercase tracking-[0.24em] opacity-55">
          a letter, handwritten &amp; sealed
        </span>

        <h1 className="hero-title">{"some things you\ncan't just text"}</h1>
        <span className="caret" aria-hidden="true" />

        <button
          type="button"
          onClick={() => router.push("/write")}
          className="float-soft mt-10 block cursor-pointer transition-transform hover:scale-[1.02]"
          aria-label="Open a blank letter"
        >
          <Envelope seal="heart" width={240} />
        </button>

        <button type="button" onClick={() => router.push("/write")} className="pill mt-10">
          Start your letter
        </button>

        <a href="#ideas" className="bob mt-12" aria-label="Scroll to ideas">
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true" filter="url(#wobble)">
            <path
              d="M3 4c5 6 8 10 10 12 2-2 5-6 10-12"
              stroke="#33314e"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </header>

      {/* Ideas */}
      <section id="ideas" className="mx-auto w-full max-w-ideas scroll-mt-10">
        <h2 className="mb-4 text-center text-[19px] font-extrabold lowercase tracking-tight">
          ideas to get you started:
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {IDEAS.map((idea) => (
            <button
              key={idea.title}
              type="button"
              onClick={() => startIdea(idea.template)}
              className="sketch sketch-14 group flex min-h-[76px] items-center gap-2.5 px-3 py-3 text-left text-[13px] font-bold leading-snug transition-transform hover:-translate-y-0.5 hover:-rotate-1"
              style={{ background: idea.bg }}
            >
              <span className="shrink-0 transition-transform group-hover:-rotate-6">
                <StickerIcon type={idea.icon} size={28} />
              </span>
              <span>{idea.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mt-20">
        <h2 className="text-center text-[26px] font-extrabold lowercase tracking-tight">how it works</h2>
        <ol className="mx-auto mt-7 grid max-w-[620px] gap-3.5 sm:grid-cols-2">
          {STEPS.map((step) => (
            <li key={step.n} className="sketch flex items-center gap-3.5 px-4 py-3.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink text-[15px] font-extrabold"
                style={{ background: "#f4a4c0", borderStyle: "solid" }}
              >
                {step.n}
              </span>
              <span className="text-[14px] font-bold leading-snug">{step.label}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Demo */}
      <section className="mt-20 text-center">
        <h2 className="text-[26px] font-extrabold lowercase leading-tight tracking-tight">
          how they'll receive your letter
        </h2>
        <p className="mt-2 text-[13px] font-semibold opacity-60">tap the envelope — the seal breaks, the letter unfolds</p>

        <div className="demo-stage mx-auto mt-4 w-full max-w-[430px]">
          <div className={`demo-letter ${demoOpen ? "is-open" : ""}`} aria-hidden={!demoOpen}>
            <div className="sketch relative bg-paper px-5 pb-4 pt-5 text-left shadow-[6px_10px_0_rgba(51,49,78,0.1)]">
              <div className="font-dancing text-[19px] leading-[1.6]">
                Dear Sophie,
                {"\n\n"}
                Remember that Tuesday we got caught in the rain and laughed the whole way home? I think
                about it more than I should.
                {"\n\n"}
                Just wanted you to know.
              </div>
              <span className="pointer-events-none absolute -right-3 top-4 rotate-12">
                <StickerIcon type="star" size={34} />
              </span>
              <span className="pointer-events-none absolute bottom-14 -left-3 -rotate-12">
                <StickerIcon type="heart" size={28} />
              </span>
              <button
                type="button"
                onClick={() => router.push("/write")}
                className="pill pill-small mt-5 w-full"
              >
                Write yours
              </button>
            </div>
          </div>

          <div className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2">
            <Envelope seal="heart" label="Sophie" open={demoOpen} width={244} />
            {!demoOpen ? (
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="pill pill-small absolute -bottom-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap"
              >
                Open
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                className="absolute -bottom-2 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold lowercase underline decoration-dotted underline-offset-4 opacity-60"
              >
                seal it again
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mt-20">
        <div className="sketch px-6 py-8 sm:px-10 sm:py-10">
          <h2 className="text-[27px] font-extrabold tracking-tight">Don't wait for a reason.</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed opacity-85">
            <p>
              It was a random Tuesday. I was 24, sitting on the kitchen floor at 2am, watching the sky
              turn the colour of a peach, and thinking about everyone I loved but never told.
            </p>
            <p>
              So I wrote it down. Not a text — a letter. Something slow, something you can keep. It took
              eleven minutes and it made someone cry in a good way.
            </p>
            <p className="font-bold text-ink opacity-100">
              You don't need a birthday, a holiday, or a good excuse. Just a person and eleven minutes.
            </p>
          </div>
          <button type="button" onClick={() => router.push("/write")} className="pill pill-small mt-6">
            Write a letter
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-20">
        <h2 className="text-center text-[26px] font-extrabold lowercase tracking-tight">questions</h2>
        <div className="mx-auto mt-6 max-w-[640px] space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={faq.q} className="sketch sketch-12 faq-item overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[14.5px] font-bold"
                >
                  <span className="pr-2">{faq.q}</span>
                  <span className="text-[20px] font-normal leading-none opacity-70">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-[13.5px] leading-relaxed opacity-80">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mt-20 flex flex-col items-center text-center">
        <Seal type="star" size={44} />
        <p className="mt-3 font-caveat text-[24px] leading-tight">someone is waiting to hear from you.</p>
        <button type="button" onClick={() => router.push("/write")} className="pill mt-5">
          start writing
        </button>
      </section>

      <footer className="mt-20 border-t-2 border-dashed border-ink/20 pb-10 pt-6 text-center text-[11.5px] font-semibold lowercase leading-relaxed opacity-55">
        made with love · 100% free · no accounts, no tracking
        <br />
        every letter is encrypted in your browser
      </footer>

      {/* Keeps the templates list referenced so the build never tree-shakes a mismatch */}
      <span className="hidden">{LETTER_TEMPLATES.length} templates</span>
    </div>
  );
}
