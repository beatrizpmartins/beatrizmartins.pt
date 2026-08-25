import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";

const capabilities = [
  {
    n: "01",
    title: "Backend & APIs",
    desc: "Robust microservices, ElysiaJS, Node, and secure RESTful architectures.",
  },
  {
    n: "02",
    title: "Frontend Development",
    desc: "NextJS, React, and highly interactive interfaces using TailwindCSS.",
  },
  {
    n: "03",
    title: "Architecture & Databases",
    desc: "Relational database modeling with PostgreSQL and clean design patterns.",
  },
  {
    n: "04",
    title: "Infra & DevOps",
    desc: "Containerized deployments via Docker, Cloudflare optimization, and Vercel workflows.",
  },
  {
    n: "05",
    title: "UX and Accessibility",
    desc: "Developing intuitive, accessible layouts focused on high user satisfaction.",
  },
];

const experience = [
  { role: "CTO", org: "Avogg (Side Project)", when: "2021 — Present", current: true },
  { role: "Fullstack Developer", org: "Nor267", when: "Feb — Sep 2024" },
  { role: "PHP/Flutter Developer", org: "Edge Portugal", when: "2022 — 2023" },
  { role: "Developer Consultant", org: "Alter Solutions (Natixis)", when: "2022" },
  { role: "Tech Lead & Full Stack Developer", org: "Bizview", when: "2019 — 2022" },
];

const coreStack = [
  "PHP", "Laravel", "React", "JavaScript", "TypeScript", "NextJS",
  "Node.js", "Flutter", "SQL", "MySQL", "HTML & CSS", "Git",
];

const otherStack = ["VueJS", "jQuery", "AlpineJS", "Livewire", "Symfony", "InertiaJS", "TailwindCSS", "Agile"];

const languages = [
  { name: "Portuguese", level: "Native", pct: 100, dim: false },
  { name: "English", level: "Fluent", pct: 85, dim: false },
  { name: "French", level: "Basic", pct: 25, dim: true },
];

const chip = "text-[13px] font-medium text-chip-text bg-chip-bg border border-border-2 rounded-lg px-[14px] py-2";
const chipOutline = "text-[13px] text-chip-outline border border-border-2 rounded-lg px-[14px] py-2";
const eyebrow = "font-mono text-[11px] tracking-[0.16em] uppercase text-muted-2";
const cardHeading = "font-serif text-[40px] leading-none m-0 tracking-[-0.01em]";

export default function Home() {
  return (
    <div className="max-w-[1440px] mx-auto px-14 pt-10 pb-14 max-md:px-5 max-md:pt-7 max-md:pb-10">
      <Nav page="home" />

      <div className="grid grid-cols-12 gap-4 max-md:grid-cols-1">
        {/* Hero */}
        <section className="col-span-8 max-md:col-span-1 bg-feat-bg text-feat-text rounded-[20px] px-14 pt-14 pb-12 flex flex-col justify-between min-h-[420px]">
          <div className="flex flex-col gap-7 max-w-[640px]">
            <div className="font-mono flex items-center gap-3.5 text-[11px] tracking-[0.16em] uppercase text-feat-muted-2">
              <span className="w-11 h-px bg-feat-rule-2 block" />
              Fullstack Developer — Vila Nova de Gaia, PT
            </div>
            <h1 className="font-serif text-[76px] leading-[0.98] tracking-[-0.015em] m-0 text-balance">
              I am Beatriz, a Fullstack Developer
            </h1>
            <p className="text-lg leading-[1.6] text-feat-muted m-0 max-w-[520px] text-pretty">
              Dynamic Fullstack Developer with 6 years of extensive experience in crafting user-centric applications and robust web solutions. Expertise in PHP (Laravel), React, and Typescript.
            </p>
          </div>
          <div className="flex items-center gap-5 pt-9 flex-wrap">
            <a
              href="#contact"
              className="bg-feat-btn-bg text-feat-btn-text hover:bg-feat-btn-bg-h text-[15px] font-semibold px-7 py-[15px] rounded-full flex items-center gap-2.5"
            >
              Let&apos;s Talk <span className="text-[13px]">↗</span>
            </a>
            <Link
              href="/case-study"
              className="border border-feat-border text-feat-text hover:border-feat-text text-[15px] font-semibold px-[26px] py-3.5 rounded-full flex items-center gap-2.5"
            >
              Read case study <span className="text-[13px]">↗</span>
            </Link>
            <div className="w-px h-6 bg-feat-rule" />
            <div className="font-mono flex items-center gap-4 text-xs text-feat-muted-2">
              <a href="#" className="text-feat-muted-2 hover:text-feat-text">GitHub</a>
              <a href="#" className="text-feat-muted-2 hover:text-feat-text">LinkedIn</a>
            </div>
          </div>
        </section>

        {/* Portrait */}
        <section className="col-span-4 max-md:col-span-1 relative rounded-[20px] overflow-hidden bg-surface-3 min-h-[420px] flex items-end">
          <Image
            src="/portrait.png"
            alt="Portrait of Beatriz Martins"
            fill
            sizes="(max-width: 900px) 100vw, 480px"
            className="object-cover"
            priority
          />
          <div className="relative w-full box-border p-6 flex justify-between items-end bg-gradient-to-t from-black/85 to-transparent">
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-date">6+ years shipping</div>
          </div>
        </section>

        {/* Capabilities */}
        <section id="profile" className="spotlight-card col-span-7 max-md:col-span-1 bg-surface border border-border rounded-[20px] px-11 py-10 flex flex-col gap-8">
          <div className="flex items-baseline justify-between">
            <div className={eyebrow}>Capabilities</div>
            <div className="font-mono text-[11px] text-muted-5">05</div>
          </div>
          <h2 className={cardHeading}>What I Do Best</h2>
          <div className="flex flex-col">
            {capabilities.map((c, i) => (
              <div
                key={c.n}
                className={`grid grid-cols-[44px_1fr] gap-5 py-[18px] border-t border-divider ${
                  i === capabilities.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="font-mono text-xs text-accent pt-[3px]">{c.n}</div>
                <div className="flex flex-col gap-1.5">
                  <div className="text-base font-semibold text-text-strong">{c.title}</div>
                  <div className="text-sm leading-[1.55] text-muted text-pretty">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="spotlight-card col-span-5 max-md:col-span-1 bg-surface border border-border rounded-[20px] px-11 py-10 flex flex-col gap-8">
          <div className="flex items-baseline justify-between">
            <div className={eyebrow}>Proven Journey</div>
            <div className="font-mono text-[11px] tracking-[0.1em] text-accent">6+ YEARS XP</div>
          </div>
          <h2 className={cardHeading}>Professional Experience</h2>
          <div className="flex flex-col">
            {experience.map((e, i) => (
              <div
                key={e.role + e.org}
                className={`grid grid-cols-[1fr_auto] gap-4 items-baseline py-5 border-t border-divider ${
                  i === experience.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex flex-col gap-[5px]">
                  <div className="text-base font-semibold text-text-strong">{e.role}</div>
                  <div className="text-sm text-muted-2">{e.org}</div>
                </div>
                <div
                  className={`font-mono text-xs whitespace-nowrap tabular-nums ${
                    e.current ? "text-date" : "text-muted-3"
                  }`}
                >
                  {e.when}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section id="stack" className="spotlight-card col-span-7 max-md:col-span-1 bg-surface border border-border rounded-[20px] px-11 py-10 flex flex-col gap-7">
          <div className={eyebrow}>Core Technologies</div>
          <h2 className="font-serif text-4xl leading-none m-0 tracking-[-0.01em]">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {coreStack.map((s) => (
              <span key={s} className={chip}>{s}</span>
            ))}
          </div>
          <div className="h-px bg-divider mt-1" />
          <div className="flex flex-col gap-4">
            <div className={eyebrow}>Also Worked With</div>
            <div className="flex flex-wrap gap-2">
              {otherStack.map((s) => (
                <span key={s} className={chipOutline}>{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Languages + Beyond code */}
        <section className="col-span-5 max-md:col-span-1 flex flex-col gap-4">
          <div className="spotlight-card bg-surface border border-border rounded-[20px] px-10 py-9 flex flex-col gap-6">
            <div className={eyebrow}>Languages</div>
            <div className="flex flex-col gap-3.5">
              {languages.map((l) => (
                <div key={l.name} className="grid grid-cols-[1fr_70px_92px] gap-3.5 items-center">
                  <div className="text-[15px] font-semibold text-text-strong">{l.name}</div>
                  <div className="font-mono text-[11px] text-muted-2 text-right">{l.level}</div>
                  <div className="h-1 rounded-full bg-border overflow-hidden">
                    <div
                      className={`h-full ${l.dim ? "bg-muted-3" : "bg-accent"}`}
                      style={{ width: `${l.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="spotlight-card bg-surface border border-border rounded-[20px] px-10 py-9 flex flex-col gap-5 flex-1">
            <div className={eyebrow}>Beyond Code</div>
            <h2 className="font-serif text-[32px] leading-[1.05] m-0 tracking-[-0.01em]">Curiosities &amp; Routine</h2>
            <p className="text-[15px] leading-[1.65] text-muted m-0 text-pretty">
              Singing, playing guitar and piano, reading and writing. Currently studying Philosophy at the University of Porto.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="col-span-12 max-md:col-span-1 bg-feat-bg text-feat-text rounded-[20px] px-14 py-12 flex items-center justify-between gap-12 flex-wrap">
          <div className="flex flex-col gap-[18px] max-w-[660px]">
            <div className="font-mono flex items-center gap-2.5 text-[11px] tracking-[0.16em] uppercase text-feat-muted">
              <span className="w-[7px] h-[7px] rounded-full bg-status block" />
              Open to work — Vila Nova de Gaia, Portugal
            </div>
            <h2 className="font-serif text-[52px] leading-[1.02] m-0 tracking-[-0.015em] text-balance">
              Let&apos;s build something exceptional.
            </h2>
          </div>
          <div className="flex flex-col items-end gap-[18px]">
            <a
              href="mailto:hello@beatrizmartins.pt"
              className="bg-feat-btn-bg text-feat-btn-text hover:bg-feat-btn-bg-h text-base font-semibold px-[30px] py-4 rounded-full flex items-center gap-2.5 whitespace-nowrap"
            >
              hello@beatrizmartins.pt <span className="text-[13px]">↗</span>
            </a>
            <div className="font-mono text-[11px] text-feat-muted-2">© 2026 Beatriz Martins</div>
          </div>
        </section>
      </div>
    </div>
  );
}
