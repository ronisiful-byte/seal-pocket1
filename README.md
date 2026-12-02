# Sealed Letter

A mobile-first, zero-backend web app for writing, sealing, and sharing letters as
encrypted links + QR codes. Inspired by the hand-drawn notebook aesthetic of
letter.janapasabi.com, rebuilt without any paid email checkout: everything is
encrypted in the browser and shared via a unique link (and QR code) that only the
recipient can open.

**Nothing is ever sent to a server.** Letters are compressed with lz-string and
encrypted with AES-GCM (256-bit key, 96-bit IV) per letter. The key lives in the
URL hash (`/open#v1...`), which browsers never send to servers. Optional
passcode protection uses PBKDF2-SHA256 (210,000 iterations).

## Features

- 4-page flow: Landing → Write → Customize → Share, plus recipient view `/open`.
- Hand-drawn soft-pink notebook look: SVG wobble/rough filters, paper + envelope
  SVG, 6 wax seals, 8 stickers, Polaroid photos.
- Multiple letter fonts (Caveat, Indie Flower, Twinkle Star, Dancing Script).
- Client-side photo compression (max 600px, JPEG 0.7) embedded as Polaroids.
- QR code generation, copy-link, download QR PNG, preview letter, start over.
- Draft persisted in `sessionStorage` across the flow.
- Zero config on Vercel: static client pages, no database, no server routes.

## Tech stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 3.4
- `lz-string`, `qrcode.react`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3006.

### Scripts

- `npm run dev` — start dev server on port 3006
- `npm run build` — production build
- `npm run start` — start production server on port 3006
- `npm run typecheck` — TypeScript check

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel (framework auto-detected as Next.js).
3. No environment variables required. Deploy.

## Privacy

All encryption, compression, and QR generation happen in the browser. The
deployed site serves only static assets; letter contents never touch a server.

## License

MIT
