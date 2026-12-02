import type { Draft, SealedLetter } from "./types";

const DRAFT_KEY = "letter-draft-v1";
const SEALED_KEY = "letter-sealed-v1";

export const STARTER_LETTER = `Dear Alexander,

It's strange, isn't it? ...`;

export function emptyDraft(): Draft {
  return {
    to: "",
    body: STARTER_LETTER,
    font: "dancing",
    seal: "heart",
    stickers: [],
    photos: [],
    passcode: "",
  };
}

export function loadDraft(): Draft {
  if (typeof window === "undefined") return emptyDraft();
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return emptyDraft();
    const parsed = JSON.parse(raw) as Partial<Draft>;
    return {
      ...emptyDraft(),
      ...parsed,
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
      photos: Array.isArray(parsed.photos) ? parsed.photos : [],
    };
  } catch {
    return emptyDraft();
  }
}

export function saveDraft(draft: Draft) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // storage can be full (photos) or blocked; the flow still works in-memory
  }
}

export function clearDraft() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(DRAFT_KEY);
  window.sessionStorage.removeItem(SEALED_KEY);
}

export function loadSealed(): SealedLetter | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SEALED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SealedLetter;
    if (!parsed?.hash) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSealed(sealed: SealedLetter) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SEALED_KEY, JSON.stringify(sealed));
  } catch {
    // ignore quota errors
  }
}

export function clearSealed() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(SEALED_KEY);
}
