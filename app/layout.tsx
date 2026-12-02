import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SketchFilters } from "@/components/SketchFilters";

export const metadata: Metadata = {
  title: "some things you can't just text",
  description:
    "Write a hand-drawn letter, seal it into a private encrypted link and a QR code. Free, no account, nothing stored on a server.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8e2eb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;600;700;800&family=Caveat:wght@400;600&family=Indie+Flower&family=Twinkle+Star&family=Dancing+Script:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SketchFilters />
        {children}
      </body>
    </html>
  );
}
