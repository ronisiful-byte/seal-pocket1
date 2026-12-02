export type FontKey = "caveat" | "indie" | "twinkle" | "dancing";

export type SealKey = "heart" | "teddy" | "sunflower" | "lily" | "bow" | "star";

export type StickerType =
  | "heart"
  | "star"
  | "butterfly"
  | "flower"
  | "sparkle"
  | "bow"
  | "smiley"
  | "teddy";

export interface Sticker {
  id: string;
  type: StickerType;
  /** position on the letter paper, in percent of the paper box */
  x: number;
  y: number;
}

export interface Photo {
  id: string;
  /** compressed data URL */
  src: string;
  caption: string;
  tilt: number;
}

export interface Draft {
  to: string;
  body: string;
  font: FontKey;
  seal: SealKey;
  stickers: Sticker[];
  photos: Photo[];
  passcode: string;
}

/** The encrypted payload that travels inside the link. */
export interface LetterPayload {
  to: string;
  body: string;
  font: FontKey;
  seal: SealKey;
  stickers: Sticker[];
  photos: { src: string; caption: string; tilt: number }[];
  createdAt: string;
}

export interface SealedLetter {
  /** the `#v1...` hash fragment */
  hash: string;
  mode: "key" | "passcode";
  createdAt: string;
}
