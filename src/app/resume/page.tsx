import type { Metadata } from "next";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Résumé — Beatriz Martins",
  description: "Curriculum vitae of Beatriz Martins, Full Stack Developer.",
};

const skills = ["Node.js", "HTML & CSS", "SQL", "MySQL", "Git", "React", "PHP", "JavaScript", "Flutter", "NextJS"];
const languages = ["Portuguese", "English", "French"];

const label = "font-mono text-[10px] tracking-[0.18em] uppercase text-muted-4";
const bullet = "text-accent";
const bulletRow = "grid grid-cols-[14px_1fr] gap-3.5 text-base leading-[1.7] text-muted";
const jobHeading = "flex items-baseline justify-between gap-8 flex-wrap";
const jobTitle = "font-serif text-[30px] leading-[1.15] m-0 tracking-[-0.01em]";
const jobDate = "font-mono text-xs text-date whitespace-nowrap tabular-nums";
const jobPara = "text-base leading-[1.75] text-muted m-0 text-pretty";

export default function ResumePage() {
  return (
    <div className="max-w-[1440px] mx-auto px-14 pt-10 pb-20 max-md:px-5 max-md:pt-7">
      <Nav page="resume" />

      <header className="grid grid-cols-[1fr_auto] gap-16 items-end pb-9 border-b border-border max-md:grid-cols-1 max-md:items-start max-md:gap-6">
        <div className="flex flex-col gap-[18px]">
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-3">Curriculum Vitae</div>
          <h1 className="font-serif text-[92px] leading-[0.92] tracking-[-0.02em] m-0 max-md:text-[56px]">
            Beatriz Martins
          </h1>
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-accent">Full Stack Developer</div>
        </div>
        <div className="flex flex-col gap-1.5 text-right text-sm leading-[1.7] text-muted max-md:text-left">
          <div>Vila Nova de Gaia, Portugal</div>
          <div>+351 916 821 111</div>
          <a href="mailto:hello@beatrizmartins.pt" className="text-text">hello@beatrizmartins.pt</a>
        </div>
      </header>

      <div className="grid grid-cols-[280px_1fr] gap-20 pt-14 max-md:grid-cols-1 max-md:gap-10">
        <aside className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className={label}>Details</div>
            <div className="text-sm leading-[1.8] text-muted">
              Praceta Luis de Camões<br />Vila Nova de Gaia<br />Portugal
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className={label}>Links</div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#">LinkedIn</a>
              <a href="#">Website</a>
              <a href="#">GitHub</a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className={label}>Skills</div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <span key={s} className="text-[13px] text-chip-outline border border-border-2 rounded-md px-[11px] py-[5px]">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className={label}>Languages</div>
            <div className="flex flex-col gap-2 text-sm text-text">
              {languages.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className={label}>Hobbies</div>
            <div className="text-sm leading-[1.7] text-muted text-pretty">
              Singing, playing guitar and piano, reading and writing.
            </div>
          </div>
        </aside>

        <main className="flex flex-col gap-[72px] max-w-[820px]">
          <section>
            <div className={`${label} pb-6`}>Profile</div>
            <p className="font-serif text-[26px] leading-[1.45] text-text m-0 text-pretty">
              Dynamic Fullstack Developer with 6 years of extensive experience in crafting user-centric applications and robust web solutions. Expertise in PHP (Laravel), React, and Typescript drives a dedication to delivering high-quality software that elevates user experience across diverse platforms. Proven leadership in managing technology teams and executing complex projects using Agile methodologies ensures timely and effective delivery. Passionate about harnessing innovative technologies to address real-world challenges and enhance operational efficiency. Committed to contributing technical expertise and a collaborative spirit to achieve success in a Full Stack Developer role.
            </p>
          </section>

          <section>
            <div className={`${label} pb-2`}>Employment History</div>

            <article className="grid grid-cols-1 gap-4 py-9 border-t border-divider">
              <div className={jobHeading}>
                <h3 className={jobTitle}>Fullstack Developer at Nor267, Porto</h3>
                <div className={jobDate}>Feb 2024 — Sep 2024</div>
              </div>
              <p className={jobPara}>
                At Nor267 I was responsible for creating and maintaining multiple websites written in PHP (some in Laravel/Symfony and others in pure PHP) and ReactJS, VueJS or jQuery as the frontend technology, creating newsletters and managing webservers. I&apos;ve also created a website using NextJS/NodeJS and Laravel for a group of restaurants. At Nor267 I improved both my frontend skills (the websites had a huge complexity in the frontend) and my PHP (Laravel) skills, building fully-customizable backoffices and a CMS using the TALL stack (Tailwind, AlpineJS, Laravel and Livewire). I&apos;ve also had experience with InertiaJS, which connected Laravel and VueJS/ReactJS with ease.
              </p>
            </article>

            <article className="grid grid-cols-1 gap-4 py-9 border-t border-divider">
              <div className={jobHeading}>
                <h3 className={jobTitle}>CTO at Avogg (Side Project), Vila Nova de Gaia</h3>
                <div className={jobDate}>Jan 2021 — Present</div>
              </div>
              <p className={jobPara}>
                Founded in 2021, Avogg aims to create efficient software to improve the lives of people and entrepreneurs around the world, while maintaining an affordable price. With quality always guaranteed, we create everything from simple presentation websites for companies or organizations to complex mobile/desktop applications that involve valuable data. Although we are a young company, the Avogg team strives to promote a premium user experience that makes users want to recommend us to their colleagues.
              </p>
              <p className={jobPara}>
                At Avogg I am responsible for leading the technology team in a series of projects for a wide range of sectors. I use Agile principles to lead the team and also worked on the code, using React, PHP (Laravel), jQuery, AlpineJS and Flutter (both for mobile and desktop applications).
              </p>
            </article>

            <article className="grid grid-cols-1 gap-4 py-9 border-t border-divider">
              <div className={jobHeading}>
                <h3 className={jobTitle}>PHP/Flutter Developer at Edge Portugal, Porto</h3>
                <div className={jobDate}>Sep 2022 — Apr 2023</div>
              </div>
              <p className={jobPara}>
                As a mobile developer, I had the opportunity to work on a Flutter application that allowed users to set loans through a simulator. The project entailed a lot of debugging and fixing of old bugs that had been plaguing the application for some time. My role was to ensure that the application was running smoothly and that the simulator was accurately reflecting the loan settings of the user. Despite the challenges I faced, I was able to successfully debug the application and fix all the old bugs. I spent a considerable amount of time testing and making sure that the simulator was running smoothly. In addition to fixing the bugs, I also implemented some minor improvements to the user interface.
              </p>
              <p className={jobPara}>
                As a web developer, I&apos;ve developed a sports club management system that included a special feature called &quot;Talks&quot;. This feature allowed coaches to create questionnaires for teams and individual athletes to answer, with the ability to later respond to the athlete&apos;s answers. The system was built using an MVC framework in PHP, ensuring efficiency and scalability. It provided an easy and effective way to communicate and gather information, ultimately improving team performance.
              </p>
            </article>

            <article className="grid grid-cols-1 gap-5 py-9 border-t border-divider">
              <div className={jobHeading}>
                <h3 className={jobTitle}>Developer Consultant at Alter Solutions (Natixis), Porto</h3>
                <div className={jobDate}>Apr 2022 — Sep 2022</div>
              </div>
              <div className="flex flex-col gap-3">
                <div className={bulletRow}><span className={bullet}>·</span><span>Led infrastructure and server projects, focusing on PHP development.</span></div>
                <div className={bulletRow}><span className={bullet}>·</span><span>Developed a planning web application for managing team sprints and vacations using React, Vue, and Laravel.</span></div>
                <div className={bulletRow}><span className={bullet}>·</span><span>Enhanced user experience through a comprehensive interface for logging sprint details, objectives, and progress.</span></div>
                <div className={bulletRow}><span className={bullet}>·</span><span>Collaborated with cross-functional teams to ensure alignment on project requirements and timelines.</span></div>
                <div className={bulletRow}><span className={bullet}>·</span><span>Implemented Agile methodologies to streamline project delivery and improve operational efficiency.</span></div>
              </div>
            </article>

            <article className="grid grid-cols-1 gap-5 py-9 border-t border-b border-divider">
              <div className={jobHeading}>
                <h3 className={jobTitle}>Tech Lead &amp; Full Stack Developer at Bizview, Maia</h3>
                <div className={jobDate}>Oct 2019 — Feb 2022</div>
              </div>
              <p className={jobPara}>I worked on Bizview as a web and mobile developer. There, I worked with teams of 2 people on several projects, such as:</p>
              <div className="flex flex-col gap-3">
                <div className={bulletRow}><span className={bullet}>·</span><span>A mobile (Flutter) and web app (NextJS/NodeJs and Laravel) where students could send their work to their teachers, and teachers could evaluate their work.</span></div>
                <div className={bulletRow}><span className={bullet}>·</span><span>A mobile application (Flutter) for a clinic, where patients could schedule a medical appointment and see their checking account. The backend was developed in Laravel as a middleware between the mobile application and the clinic&apos;s Api.</span></div>
                <div className={bulletRow}><span className={bullet}>·</span><span>Some small fixes on legacy websites in Laravel.</span></div>
              </div>
              <p className={jobPara}>In all of the projects I was assigned to I had to setup the VPS where the project would be hosted.</p>
            </article>
          </section>

          <section className="grid grid-cols-2 gap-16 max-md:grid-cols-1 max-md:gap-10">
            <div>
              <div className={`${label} pb-6`}>Education</div>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                  <div className="text-[17px] font-semibold text-text-strong">Philosophy, University of Porto, Porto</div>
                  <div className="font-mono text-xs text-muted-3">Sep 2023 — Present</div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="text-[17px] font-semibold text-text-strong text-pretty">
                    Level 4 — Informatic and multimedia technologies, Colégio de Gaia, Porto
                  </div>
                  <div className="font-mono text-xs text-muted-3">Sep 2019 — Jul 2021</div>
                  <div className="text-[15px] text-muted pt-0.5">Graduated with 19/20 values.</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div>
                <div className={`${label} pb-6`}>Internships</div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <div className="text-[17px] font-semibold text-text-strong">Programming Teacher, Porto</div>
                    <div className="font-mono text-xs text-muted-3">Nov 2019</div>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-1">
                    <div className="grid grid-cols-[14px_1fr] gap-3 text-[15px] leading-[1.65] text-muted"><span className={bullet}>·</span><span>Assisted the Head Teacher with daily tasks and special projects as needed.</span></div>
                    <div className="grid grid-cols-[14px_1fr] gap-3 text-[15px] leading-[1.65] text-muted"><span className={bullet}>·</span><span>Worked with the head teacher to create invigorating and engaging lesson plans.</span></div>
                    <div className="grid grid-cols-[14px_1fr] gap-3 text-[15px] leading-[1.65] text-muted"><span className={bullet}>·</span><span>Applied advanced knowledge of programming languages and development tools.</span></div>
                  </div>
                </div>
              </div>
              <div>
                <div className={`${label} pb-6`}>Courses</div>
                <div className="flex flex-col gap-5">
                  <div className="text-[17px] font-semibold text-text-strong">HTML, CSS and PHP, Hacking Heroes</div>
                  <div className="flex flex-col gap-1.5">
                    <div className="text-[17px] font-semibold text-text-strong">Fullstack AI Challenge, Rocketseat</div>
                    <div className="font-mono text-xs text-muted-3">Oct 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="flex items-baseline justify-between gap-10 pt-2 border-t border-border flex-wrap">
            <div className="font-serif text-[34px] leading-[1.1] pt-9">Let&apos;s build something exceptional.</div>
            <a href="mailto:hello@beatrizmartins.pt" className="font-mono text-[13px] tracking-[0.06em] whitespace-nowrap">
              hello@beatrizmartins.pt ↗
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}
