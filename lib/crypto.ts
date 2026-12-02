import LZString from "lz-string";
import type { LetterPayload, SealKey } from "./types";

/**
 * Client-side envelope encryption, no server involved.
 *
 *   #v1.<mode>.<seal>.<base64url(to)>.<base64url(data)>
 *
 * mode "k"  (link is the key):  data = iv(12) || ciphertext || rawKey(32)
 * mode "p"  (passcode):        data = salt(16) || iv(12) || ciphertext
 *
 * Every call makes a brand-new 256-bit AES-GCM key and 96-bit IV, so the same
 * letter sealed twice produces two completely different links.
 */

const te = new TextEncoder();
const td = new TextDecoder();
const PBKDF2_ITERATIONS = 210_000;

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = base64.length % 4 ? "=".repeat(4 - (base64.length % 4)) : "";
  const binary = atob(base64 + padding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function concatBytes(...parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

async function derivePasscodeKey(passcode: string, salt: Uint8Array): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey(
    "raw",
    te.encode(passcode),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function sealLetter(
  payload: LetterPayload,
  passcode?: string,
): Promise<string> {
  const plaintext = LZString.compressToUint8Array(JSON.stringify(payload));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const usePasscode = Boolean(passcode && passcode.length > 0);

  let key: CryptoKey;
  let rawKey: Uint8Array | null = null;
  let salt: Uint8Array | null = null;

  if (usePasscode) {
    salt = crypto.getRandomValues(new Uint8Array(16));
    key = await derivePasscodeKey(passcode as string, salt);
  } else {
    rawKey = crypto.getRandomValues(new Uint8Array(32));
    key = await crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["encrypt"]);
  }

  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plaintext),
  );

  const data = usePasscode
    ? concatBytes(salt as Uint8Array, iv, ciphertext)
    : concatBytes(iv, ciphertext, rawKey as Uint8Array);

  const to = toBase64Url(te.encode(payload.to ?? ""));
  return `#v1.${usePasscode ? "p" : "k"}.${payload.seal}.${to}.${toBase64Url(data)}`;
}

export interface LinkMeta {
  mode: "key" | "passcode";
  seal: SealKey;
  to: string;
}

export function parseLetterHash(hash: string): LinkMeta {
  const raw = hash.replace(/^#/, "");
  const parts = raw.split(".");
  if (parts.length !== 5 || parts[0] !== "v1") {
    throw new Error("invalid-link");
  }
  const mode = parts[1] === "p" ? "passcode" : "key";
  const seal = (parts[2] || "heart") as SealKey;
  let to = "";
  try {
    to = td.decode(fromBase64Url(parts[3] || ""));
  } catch {
    to = "";
  }
  return { mode, seal, to };
}

export type OpenError = "invalid-link" | "passcode-required" | "wrong-passcode";

export async function openLetter(hash: string, passcode?: string): Promise<LetterPayload> {
  const meta = parseLetterHash(hash);
  const parts = hash.replace(/^#/, "").split(".");
  const data = fromBase64Url(parts[4] || "");

  let key: CryptoKey;
  let iv: Uint8Array;
  let ciphertext: Uint8Array;

  if (meta.mode === "passcode") {
    if (!passcode) throw new Error("passcode-required");
    if (data.length < 16 + 12) throw new Error("invalid-link");
    const salt = data.subarray(0, 16);
    iv = data.subarray(16, 28);
    ciphertext = data.subarray(28);
    key = await derivePasscodeKey(passcode, salt);
  } else {
    if (data.length < 12 + 32 + 16) throw new Error("invalid-link");
    iv = data.subarray(0, 12);
    ciphertext = data.subarray(12, data.length - 32);
    const rawKey = data.subarray(data.length - 32);
    key = await crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["decrypt"]);
  }

  let plaintext: Uint8Array;
  try {
    plaintext = new Uint8Array(
      await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext),
    );
  } catch {
    throw new Error(meta.mode === "passcode" ? "wrong-passcode" : "invalid-link");
  }

  const json = LZString.decompressFromUint8Array(plaintext);
  if (!json) throw new Error("invalid-link");
  return JSON.parse(json) as LetterPayload;
}
