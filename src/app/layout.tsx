import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import CardSpotlight from "@/components/CardSpotlight";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Beatriz Martins — Fullstack Developer",
  description:
    "Dynamic Fullstack Developer with 6 years of experience crafting user-centric applications and robust web solutions. Expertise in PHP (Laravel), React, and TypeScript.",
};

// Inline script keeps the saved theme applied before first paint, avoiding a
// flash of the wrong theme.
const themeInitScript = `
(function () {
  try {
    var t = localStorage.getItem('bm-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <CardSpotlight />
        {children}
      </body>
    </html>
  );
}
