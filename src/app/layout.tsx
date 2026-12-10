import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { coupleNames, site } from "@/content/site";
import "./globals.css";

// Fonts ship with the code (src/app/fonts, OFL) so builds never wait on Google Fonts.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
});
const jost = localFont({
  src: "./fonts/jost-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: { default: coupleNames, template: `%s · ${coupleNames}` },
  description: `${coupleNames} are getting married ${site.dateLabel} at ${site.venue.name}.`,
};

export const viewport: Viewport = {
  themeColor: "#f2f4ee",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
