import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navLinkClass = "text-muted";

export default function Nav({ page }: { page: "home" | "resume" | "case-study" }) {
  return (
    <nav
      className={`flex items-center justify-between ${
        page === "resume" ? "px-0 pt-0 pb-14" : "px-2 pt-0 pb-8"
      }`}
    >
      {page === "home" ? (
        <div className="font-serif text-[26px] tracking-[0.01em]">Beatriz Martins.</div>
      ) : (
        <Link
          href="/"
          className="font-serif text-[26px] tracking-[0.01em] text-text hover:text-text-strong"
        >
          Beatriz Martins.
        </Link>
      )}

      <div className="flex items-center gap-6">
        <div className="flex gap-7 text-sm text-muted font-medium">
          {page === "home" ? (
            <a href="#profile" className={navLinkClass}>Profile</a>
          ) : (
            <Link href="/#profile" className={navLinkClass}>Profile</Link>
          )}
          {page === "home" ? (
            <a href="#stack" className={navLinkClass}>Tech Stack</a>
          ) : (
            <Link href="/#stack" className={navLinkClass}>Tech Stack</Link>
          )}
          {page === "resume" ? (
            <span className="text-text">Résumé</span>
          ) : (
            <Link href="/resume" className={navLinkClass}>Résumé</Link>
          )}
        </div>

        <ThemeToggle />

        {page === "resume" ? (
          <a
            href="/Beatriz-Martins-CV.pdf"
            download
            className="flex items-center gap-2 bg-pill-bg text-pill-text text-sm font-semibold px-5 py-[11px] rounded-full hover:bg-pill-bg-h"
          >
            Download PDF ↓
          </a>
        ) : (
          <a
            href={page === "home" ? "#contact" : "mailto:hello@beatrizmartins.pt"}
            className="flex items-center gap-2 bg-pill-bg text-pill-text text-sm font-semibold px-5 py-[11px] rounded-full hover:bg-pill-bg-h"
          >
            <span className="w-[7px] h-[7px] rounded-full bg-status block" />
            Let&apos;s Connect
          </a>
        )}
      </div>
    </nav>
  );
}
