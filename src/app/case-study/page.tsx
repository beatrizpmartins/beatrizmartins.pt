import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Case Study — Beatriz Martins",
  description: "A case study walkthrough: the problem, the approach, the architecture, and the outcome.",
};

const meta = [
  { k: "Role", v: "Tech Lead, Full Stack" },
  { k: "Timeline", v: "4 months, 2025" },
  { k: "Team", v: "3 engineers, 1 designer" },
  { k: "Stack", v: "NextJS · ElysiaJS · PostgreSQL" },
];

const baseline = [
  "Metric before — e.g. p95 latency",
  "Metric before — e.g. deploy frequency",
  "Metric before — e.g. support tickets/week",
];

const decisions = [
  { n: "01", title: "Decision one", desc: "What you chose, what you rejected, and the trade-off you accepted." },
  { n: "02", title: "Decision two", desc: "What you chose, what you rejected, and the trade-off you accepted." },
  { n: "03", title: "Decision three", desc: "What you chose, what you rejected, and the trade-off you accepted." },
];

const outcomes = [
  { value: "00%", desc: "Result one — improvement against the baseline" },
  { value: "00%", desc: "Result two — improvement against the baseline" },
  { value: "00×", desc: "Result three — improvement against the baseline" },
];

const eyebrow = "font-mono text-[11px] tracking-[0.16em] uppercase text-muted-2";

function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`spotlight-card relative rounded-2xl overflow-hidden bg-surface-2 border border-border flex items-center justify-center ${className ?? ""}`}>
      <div className="absolute inset-0 stripe-placeholder" />
      <div className="font-mono relative text-[11px] tracking-[0.14em] text-muted-4 uppercase">{label}</div>
    </div>
  );
}

export default function CaseStudyPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-14 pt-10 pb-14 max-md:px-5 max-md:pt-7 max-md:pb-10">
      <Nav page="case-study" />

      <div className="grid grid-cols-12 gap-4 max-md:grid-cols-1">
        {/* Header */}
        <section className="col-span-12 bg-feat-bg text-feat-text rounded-[20px] p-14 max-md:p-7 flex flex-col gap-10">
          <div className="flex flex-col gap-6 max-w-[840px]">
            <div className="font-mono flex items-center gap-3.5 text-[11px] tracking-[0.16em] uppercase text-feat-muted-2">
              <span className="w-11 h-px bg-feat-rule-2 block" />
              Case Study 01
            </div>
            <h1 className="font-serif text-[72px] leading-[0.98] tracking-[-0.015em] m-0 text-balance max-md:text-[48px]">
              Project name goes here
            </h1>
            <p className="text-xl leading-[1.55] text-feat-muted m-0 max-w-[660px] text-pretty">
              One sentence on what the product does and who it is for. One more on why it was hard.
            </p>
          </div>
          <div className="grid grid-cols-4 gap-8 border-t border-feat-rule pt-8 max-md:grid-cols-1">
            {meta.map((m) => (
              <div key={m.k} className="flex flex-col gap-2">
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-2">{m.k}</div>
                <div className="text-base font-semibold">{m.v}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-12">
          <Placeholder label="hero shot — product UI, 16:6" className="h-[520px]" />
        </section>

        {/* The problem */}
        <section className="spotlight-card col-span-7 max-md:col-span-1 bg-surface border border-border rounded-[20px] p-11 flex flex-col gap-6">
          <div className={eyebrow}>01 — The Problem</div>
          <h2 className="font-serif text-4xl leading-[1.02] m-0 tracking-[-0.01em]">What was broken</h2>
          <p className="text-base leading-[1.7] text-muted m-0 text-pretty">
            Two or three paragraphs. Describe the state of things before you arrived: the constraint, the cost of leaving it alone, and who was feeling the pain. Concrete numbers here do more work than adjectives.
          </p>
          <div className="font-mono border-l-2 border-border-2 pl-4 py-1 text-[11px] leading-[1.7] text-muted-4">
            Keep it to ~120 words. Name the constraint, not the technology.
          </div>
        </section>

        {/* Baseline */}
        <section className="spotlight-card col-span-5 max-md:col-span-1 bg-surface border border-border rounded-[20px] p-11 flex flex-col gap-7 justify-center">
          <div className={eyebrow}>Baseline</div>
          <div className="flex flex-col gap-5">
            {baseline.map((b, i) => (
              <div
                key={b}
                className={`flex flex-col gap-1.5 ${i === baseline.length - 1 ? "" : "pb-5 border-b border-divider"}`}
              >
                <div className="font-serif text-[44px] leading-none text-accent">00</div>
                <div className="text-sm text-muted">{b}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="spotlight-card col-span-12 bg-surface border border-border rounded-[20px] p-11 flex flex-col gap-6">
          <div className="flex flex-col gap-5 max-w-[760px]">
            <div className={eyebrow}>02 — Approach</div>
            <h2 className="font-serif text-4xl leading-[1.02] m-0 tracking-[-0.01em]">How I approached it</h2>
            <p className="text-base leading-[1.7] text-muted m-0 text-pretty">
              A short lead-in, then the three decisions below. This is the section a hiring manager actually reads — each decision should name the alternative you rejected and why.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
            {decisions.map((d) => (
              <div key={d.n} className="spotlight-card bg-surface-2 border border-border rounded-2xl p-8 flex flex-col gap-3.5">
                <div className="font-mono text-xs text-accent">{d.n}</div>
                <div className="text-[19px] font-semibold text-text-strong">{d.title}</div>
                <div className="text-sm leading-[1.65] text-muted text-pretty">{d.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section className="spotlight-card col-span-5 max-md:col-span-1 bg-surface border border-border rounded-[20px] p-11 flex flex-col gap-6">
          <div className={eyebrow}>03 — Architecture</div>
          <h2 className="font-serif text-[36px] leading-[1.02] m-0 tracking-[-0.01em]">How it fits together</h2>
          <p className="text-base leading-[1.7] text-muted m-0 text-pretty">
            Walk through the request path in plain language. Service boundaries, where state lives, what happens when something fails.
          </p>
        </section>

        <section className="col-span-7 max-md:col-span-1">
          <Placeholder label="architecture diagram — 16:9" className="min-h-[360px]" />
        </section>

        {/* Interface */}
        <section className="spotlight-card col-span-12 bg-surface border border-border rounded-[20px] p-11 flex flex-col gap-7">
          <div className={eyebrow}>04 — Interface</div>
          <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
            <Placeholder label="screen — before" className="h-80" />
            <Placeholder label="screen — after" className="h-80" />
          </div>
          <div className="font-mono border-l-2 border-border-2 pl-4 py-1 text-[11px] leading-[1.7] text-muted-4">
            One caption per pair — say what changed and what it fixed.
          </div>
        </section>

        {/* Outcome */}
        <section className="col-span-12 bg-feat-bg text-feat-text rounded-[20px] px-14 py-[52px] max-md:px-7 max-md:py-9 flex flex-col gap-6">
          <div className="flex flex-col gap-[18px] max-w-[720px]">
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-feat-muted-2">05 — Outcome</div>
            <h2 className="font-serif text-[48px] leading-[1.02] m-0 tracking-[-0.015em]">What shipped, and what it changed</h2>
            <p className="text-[17px] leading-[1.65] text-feat-muted m-0 text-pretty">
              Close with the result and one honest note on what you would do differently. The reflection is what separates a case study from a changelog.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-10 border-t border-feat-rule pt-9 max-md:grid-cols-1">
            {outcomes.map((o) => (
              <div key={o.desc} className="flex flex-col gap-2">
                <div className="font-serif text-[56px] leading-none">{o.value}</div>
                <div className="text-[15px] text-feat-muted">{o.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Next */}
        <section className="spotlight-card col-span-12 bg-surface border border-border rounded-[20px] px-11 py-10 flex items-center justify-between gap-10 flex-wrap">
          <div className="flex flex-col gap-2.5">
            <div className={eyebrow}>Next</div>
            <div className="font-serif text-[34px] leading-[1.05]">Case Study 02 — project name</div>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="border border-border-strong hover:border-border-strong-h text-chip-text text-[15px] font-semibold px-[26px] py-3.5 rounded-full whitespace-nowrap">
              Back to portfolio
            </Link>
            <a href="#" className="bg-pill-bg hover:bg-pill-bg-h text-pill-text text-[15px] font-semibold px-[26px] py-3.5 rounded-full flex items-center gap-2.5 whitespace-nowrap">
              Read next <span className="text-[13px]">↗</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
