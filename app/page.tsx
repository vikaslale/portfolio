import { existsSync } from "node:fs";
import path from "node:path";
import RichText from "@/components/RichText";
import {
  achievements,
  atAGlance,
  education,
  experience,
  highlights,
  profile,
  projects,
  skills,
  strengths,
  summary,
} from "@/lib/resume";

const hasResumePdf = existsSync(path.join(process.cwd(), "public", profile.resumeFile));
// Direct PDF download when the file exists; otherwise fall back to the printable /resume page.
const resumeLink = hasResumePdf
  ? { href: `/${profile.resumeFile}`, download: true as const }
  : { href: "/resume" };

const DownloadIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

const gradientText = "bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600 bg-clip-text text-transparent";
const glass =
  "rounded-3xl border border-slate-900/10 bg-white/70 backdrop-blur-sm transition duration-300 hover:border-indigo-400/40 hover:bg-white";

function SectionHeading({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="flex items-center gap-3 font-mono text-sm text-indigo-600">
        <span>{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-indigo-400 to-transparent" />
        <span className="uppercase tracking-[0.25em]">{eyebrow}</span>
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-[15px] leading-7 text-slate-600">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg className="mt-[7px] h-3.5 w-3.5 shrink-0 text-sky-600" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            <RichText text={item} boldClassName="font-semibold text-slate-800" />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Tag({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "accent" }) {
  const styles =
    tone === "accent"
      ? "border-indigo-400/30 bg-indigo-500/10 text-indigo-700"
      : "border-slate-900/10 bg-slate-900/5 text-slate-700";
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${styles}`}>
      {children}
    </span>
  );
}

function AtAGlance() {
  return (
    <div className="relative">
      <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-indigo-500/40 via-sky-500/30 to-emerald-400/30 blur-2xl" />
      <div className="relative overflow-hidden rounded-3xl border border-slate-900/10 bg-white/95 shadow-2xl">
        <div className="flex items-center gap-4 border-b border-slate-900/10 p-6">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 text-lg font-bold text-white">
            VL
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">{profile.name}</p>
            <p className="text-sm text-slate-600">Profile at a glance</p>
          </div>
        </div>
        <dl className="divide-y divide-slate-900/5">
          {atAGlance.map((row) => (
            <div key={row.label} className="grid grid-cols-[8.5rem_1fr] gap-3 px-6 py-3.5 text-sm">
              <dt className="text-slate-500">{row.label}</dt>
              <dd className="font-medium text-slate-800">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-indigo-400/20 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-sky-400/20 blur-[120px]" />
        <div className="absolute left-1/3 top-[120rem] h-[30rem] w-[30rem] rounded-full bg-emerald-400/15 blur-[140px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-slate-900/10 bg-[#faf9f6]/80 px-5 py-3 backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-bold text-white">
              VL
            </span>
            <span className="hidden font-semibold text-slate-900 sm:inline">{profile.name}</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            {...resumeLink}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            <DownloadIcon />
            Resume
          </a>
        </div>
        {/* Mobile nav */}
        <nav className="mx-auto mt-2 flex max-w-6xl gap-1 overflow-x-auto rounded-2xl border border-slate-900/10 bg-[#faf9f6]/80 p-1.5 backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 rounded-lg px-3 py-1.5 text-sm text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to new opportunities
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">
              Hi, I&apos;m <span className={gradientText}>{profile.name}</span>
            </h1>
            <p className="mt-4 text-xl font-medium text-slate-700 sm:text-2xl">
              {profile.title} <span className="text-slate-500">·</span> {profile.yearsOfExperience}+ years
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-3 py-1.5 text-sm font-medium text-indigo-700">
              <span aria-hidden>★</span> {profile.currentRole}
            </p>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">{profile.tagline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#experience"
                className="inline-flex h-12 items-center rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/40 hover:brightness-110"
              >
                View experience →
              </a>
              <a
                {...resumeLink}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-900/15 px-6 text-sm font-semibold text-slate-900 transition hover:bg-slate-900/5"
              >
                <DownloadIcon />
                Download resume
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-xl border border-slate-900/15 px-6 text-sm font-semibold text-slate-900 transition hover:bg-slate-900/5"
              >
                LinkedIn
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-900/10 pt-8 sm:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label}>
                  <dt className="text-xs text-slate-500">{h.label}</dt>
                  <dd className={`mt-1 text-2xl font-bold ${gradientText}`}>{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <AtAGlance />
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 py-20">
          <SectionHeading index="01" eyebrow="About" title="Professional summary" />
          <div className={`grid gap-6 p-8 sm:p-10 lg:grid-cols-2 ${glass}`}>
            {summary.map((para) => (
              <p key={para} className="leading-8 text-slate-600">
                {para}
              </p>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-semibold text-slate-900">What I can do for your team</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((st, i) => (
              <div key={st.title} className={`p-6 ${glass}`}>
                <span className="font-mono text-xs text-indigo-600">0{i + 1}</span>
                <h4 className="mt-2 font-semibold text-slate-900">{st.title}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">{st.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-28 py-20">
          <SectionHeading index="02" eyebrow="Career" title="Where I've worked" />
          <div className="relative space-y-8 pl-8 sm:pl-12">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-indigo-500 via-sky-500/50 to-transparent sm:left-[15px]" />
            {experience.map((job) => (
              <article key={job.client} className={`relative p-6 sm:p-8 ${glass}`}>
                <span className="absolute -left-[31px] top-9 flex h-4 w-4 items-center justify-center rounded-full bg-[#faf9f6] ring-2 ring-indigo-400 sm:-left-[41px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                </span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{job.client}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {job.role} · <span className="text-slate-500">{job.company}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {job.period && <Tag tone="accent">{job.period}</Tag>}
                    {job.location && <Tag>{job.location}</Tag>}
                  </div>
                </div>
                <p className="mt-5 rounded-2xl border border-sky-400/20 bg-sky-400/5 p-4 text-[15px] leading-7 text-slate-800">
                  {job.summary}
                </p>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Key responsibilities
                </p>
                <div className="mt-3">
                  <BulletList items={job.highlights} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-28 py-20">
          <SectionHeading index="03" eyebrow="Work" title="Key projects" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, i) => (
              <article key={project.name} className={`group relative flex flex-col overflow-hidden p-8 ${glass}`}>
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    ["from-indigo-500 to-sky-400", "from-sky-400 to-emerald-400", "from-emerald-400 to-indigo-500"][i % 3]
                  }`}
                />
                <p className="font-mono text-xs text-slate-500">PROJECT 0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900">{project.name}</h3>
                <p className="mt-1 text-sm text-sky-700">{project.subtitle}</p>
                <div className="mt-6 flex-1">
                  <BulletList items={project.highlights} />
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-900/10 pt-6">
                  {project.technologies.map((t) => (
                    <Tag key={t} tone="accent">
                      {t}
                    </Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-28 py-20">
          <SectionHeading index="04" eyebrow="Toolkit" title="Technical skills" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category} className={`p-6 ${glass}`}>
                <h3 className="font-semibold text-slate-900">{group.category}</h3>
                <p className="mt-1 text-sm text-slate-500">{group.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements + Education */}
        <section id="achievements" className="grid scroll-mt-28 gap-12 py-20 lg:grid-cols-2">
          <div>
            <SectionHeading index="05" eyebrow="Recognition" title="Awards" />
            <div className="space-y-4">
              {achievements.map((a) => (
                <div key={`${a.title}-${a.date}`} className={`flex items-center gap-4 p-5 ${glass}`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300/20 to-amber-500/10 ring-1 ring-amber-300/30">
                    <svg className="h-6 w-6 text-amber-600" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{a.title}</p>
                    <p className="text-sm text-slate-500">Atriina Technology</p>
                  </div>
                  <span className="font-mono text-xs text-slate-600">{a.date}</span>
                </div>
              ))}
            </div>
          </div>
          <div id="education" className="scroll-mt-28">
            <SectionHeading index="06" eyebrow="Academics" title="Education" />
            <div className="space-y-4">
              {education.map((e) => (
                <article key={e.degree} className={`p-6 ${glass}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{e.degree}</h3>
                      <p className="mt-1 text-sm text-slate-600">{e.institution}</p>
                    </div>
                    <Tag tone="accent">{e.year}</Tag>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 py-20">
          <div className="relative overflow-hidden rounded-3xl border border-slate-900/10 bg-gradient-to-br from-indigo-100 via-sky-50 to-emerald-50 p-8 text-center sm:p-14">
            <div className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl" />
            <p className="relative font-mono text-sm uppercase tracking-[0.25em] text-indigo-600">07 · Contact</p>
            <h2 className="relative mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Let&apos;s build something <span className={gradientText}>great</span> together.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-600">
              I&apos;m open to Angular, Node.js and full-stack roles. Reach out — I usually reply within a day.
            </p>
            <div className="relative mt-10 grid gap-4 text-left sm:grid-cols-3">
              {[
                { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { label: "Phone", value: `+91 ${profile.phone}`, href: `tel:+91${profile.phone}` },
                { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, external: true },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="rounded-2xl border border-slate-900/10 bg-white/70 p-5 transition hover:border-sky-400/50"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{c.label}</p>
                  <p className="mt-2 break-all font-medium text-slate-900">{c.value}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900/10 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
