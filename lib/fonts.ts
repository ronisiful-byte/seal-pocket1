import type { FontKey } from "./types";

export const FONTS: Record<FontKey, { label: string; stack: string; note: string }> = {
  caveat: {
    label: "Caveat",
    stack: "'Caveat', cursive",
    note: "quick, loopy pen",
  },
  indie: {
    label: "Indie Flower",
    stack: "'Indie Flower', cursive",
    note: "friendly print",
  },
  twinkle: {
    label: "Twinkle Star",
    stack: "'Twinkle Star', cursive",
    note: "tiny + sweet",
  },
  dancing: {
    label: "Dancing Script",
    stack: "'Dancing Script', cursive",
    note: "soft fountain pen",
  },
};

export const FONT_KEYS: FontKey[] = ["caveat", "indie", "twinkle", "dancing"];
