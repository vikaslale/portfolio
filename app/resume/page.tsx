import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import RichText from "@/components/RichText";
import { achievements, education, experience, profile, projects, skills, summary } from "@/lib/resume";
import type { Experience } from "@/lib/resume";

export const metadata: Metadata = {
  title: `${profile.name} – Resume`,
  description: `Resume of ${profile.name}, ${profile.title}.`,
};

const hasPdf = existsSync(path.join(process.cwd(), "public", profile.resumeFile));

// How many jobs go on page 1; the rest continue on page 2.
const JOBS_ON_PAGE_ONE = 3;
const TOTAL_PAGES = 2;

// Palette taken from the reference resume: golden-brown headings, muted gold lines.
const brown = "text-[#7a5410]";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className={`mt-5 mb-2 flex items-center gap-3 text-[17px] font-bold first:mt-0 ${brown}`}>
      <span className="shrink-0">{children}</span>
      <span className="h-px flex-1 bg-[#b9a27a]" />
    </h2>
  );
}

/** Left rail with a dot, as in the reference layout */
function TimelineItem({ children, last }: { children: React.ReactNode; last?: boolean }) {
  return (
    <div className="relative pl-5">
      <span className="absolute left-0 top-[6px] h-2.5 w-2.5 rounded-full bg-[#b9a27a]" />
      {!last && <span className="absolute left-[4.5px] top-[14px] bottom-[-6px] w-px bg-[#cdbb98]" />}
      {children}
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg className="h-3.5 w-3.5 shrink-0 text-[#7a5410]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={d} />
    </svg>
  );
}

/** One A4 sheet. On screen it looks like a paper page; when printed it is exactly one PDF page. */
function Sheet({ page, children }: { page: number; children: React.ReactNode }) {
  return (
    <article className="resume-sheet relative mx-auto mb-8 h-[297mm] w-[210mm] overflow-hidden bg-white px-[14mm] pt-[12mm] pb-[16mm] font-serif text-[12.5px] leading-[1.45] text-slate-700 shadow-xl print:mb-0 print:shadow-none">
      {children}
      <footer className="absolute inset-x-[14mm] bottom-[7mm] flex justify-between border-t border-[#e5dcc8] pt-1.5 text-[10.5px] text-slate-400">
        <span>
          {profile.name} · {profile.title}
        </span>
        <span>
          Page {page} of {TOTAL_PAGES}
        </span>
      </footer>
    </article>
  );
}

function Job({ job, last }: { job: Experience; last: boolean }) {
  return (
    <TimelineItem last={last}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-[13px] font-bold text-slate-800">
        <span>
          {job.role} <span className={brown}>– {job.client}</span>
        </span>
        <span className={brown}>{job.period ?? job.location}</span>
      </div>
      <p className="text-[12px] font-semibold text-slate-500">
        {job.company}
        {job.period && job.location && <span className="font-normal italic"> · {job.location}</span>}
      </p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-[#7a5410]">
        {job.highlights.map((h) => (
          <li key={h}>
            <RichText text={h} boldClassName="font-bold text-[#1f3a5f]" />
          </li>
        ))}
      </ul>
    </TimelineItem>
  );
}

export default function ResumePage() {
  const firstJobs = experience.slice(0, JOBS_ON_PAGE_ONE);
  const remainingJobs = experience.slice(JOBS_ON_PAGE_ONE);

  return (
    <div className="min-h-screen overflow-x-auto bg-slate-200 py-8 print:bg-white print:py-0">
      {/* Toolbar (not printed) */}
      <div className="mx-auto mb-6 flex w-[210mm] max-w-full flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <Link href="/" className="text-sm font-medium text-slate-700 hover:text-slate-950">
          ← Back to portfolio
        </Link>
        {hasPdf ? (
          <a
            href={`/${profile.resumeFile}`}
            download
            className="inline-flex h-10 items-center rounded-lg bg-[#7a5410] px-5 text-sm font-semibold text-white hover:bg-[#5f400b]"
          >
            Download PDF
          </a>
        ) : (
          <PrintButton className="inline-flex h-10 items-center rounded-lg bg-[#7a5410] px-5 text-sm font-semibold text-white hover:bg-[#5f400b]">
            Save as PDF
          </PrintButton>
        )}
      </div>

      {/* ───────────── Page 1: header, profile, recent experience ───────────── */}
      <Sheet page={1}>
        <header className="text-center">
          <h1 className={`text-[30px] font-bold tracking-wide ${brown}`}>{profile.name}</h1>
          <p className="mt-0.5 text-[13px] font-semibold text-slate-600">{profile.title}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-[12px] text-slate-700">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5">
              <Icon d="M2 5a2 2 0 012-2h16a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm2.4 0L12 10.5 19.6 5H4.4zM20 7.2l-8 5.8-8-5.8V19h16V7.2z" />
              {profile.email}
            </a>
            <a href={`tel:+91${profile.phone}`} className="flex items-center gap-1.5">
              <Icon d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1L6.6 10.8z" />
              {profile.phone}
            </a>
            <a href={profile.linkedin} className={`flex items-center gap-1.5 italic underline ${brown}`}>
              <Icon d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11.2 22 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2s-2.25 1.5-2.25 3.1V21h-4V9z" />
              {profile.linkedinLabel}
            </a>
          </div>
        </header>

        <Heading>Profile</Heading>
        <p className="text-justify">{summary.slice(0, 3).join(" ")}</p>

        <Heading>Experience [{profile.yearsOfExperience} Years]</Heading>
        <div className="space-y-3">
          {firstJobs.map((job, i) => (
            <Job key={job.client} job={job} last={i === firstJobs.length - 1} />
          ))}
        </div>
      </Sheet>

      {/* ───────────── Page 2: earlier experience, projects, skills, awards, education ───────────── */}
      <Sheet page={2}>
        {remainingJobs.length > 0 && (
          <>
            <Heading>Experience (continued)</Heading>
            <div className="space-y-3">
              {remainingJobs.map((job, i) => (
                <Job key={job.client} job={job} last={i === remainingJobs.length - 1} />
              ))}
            </div>
          </>
        )}

        <Heading>Key Projects</Heading>
        <div className="space-y-2.5">
          {projects.map((p, i) => (
            <TimelineItem key={p.name} last={i === projects.length - 1}>
              <p className="text-[13px] font-bold text-slate-800">
                {p.name} <span className="font-semibold text-slate-500">– {p.subtitle}</span>
              </p>
              <p className="text-[11.5px]">
                <span className={`font-bold ${brown}`}>Technologies:</span> {p.technologies.join(", ")}
              </p>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-5 marker:text-[#7a5410]">
                {p.highlights.map((h) => (
                  <li key={h}>
                    <RichText text={h} boldClassName="font-bold text-[#1f3a5f]" />
                  </li>
                ))}
              </ul>
            </TimelineItem>
          ))}
        </div>

        <Heading>Technical Skills</Heading>
        <div className="space-y-1">
          {skills.map((group, i) => (
            <TimelineItem key={group.category} last={i === skills.length - 1}>
              <p>
                <span className={`font-bold ${brown}`}>{group.category}:</span> {group.items.join(", ")}
              </p>
            </TimelineItem>
          ))}
        </div>

        <Heading>Achievements</Heading>
        <div className="space-y-1">
          {achievements.map((a, i) => (
            <TimelineItem key={`${a.title}-${a.date}`} last={i === achievements.length - 1}>
              <div className="flex justify-between gap-4">
                <span className={`font-bold ${brown}`}>{a.title}</span>
                <span className="text-slate-600">{a.date}</span>
              </div>
            </TimelineItem>
          ))}
        </div>

        <Heading>Education</Heading>
        <div className="space-y-1">
          {education.map((e, i) => (
            <TimelineItem key={e.degree} last={i === education.length - 1}>
              <div className="flex justify-between gap-4">
                <span className="font-bold text-slate-800">
                  {e.degree} <span className="font-semibold text-slate-600">— {e.institution}</span>
                </span>
                <span className="italic text-slate-600">{e.year}</span>
              </div>
            </TimelineItem>
          ))}
        </div>
      </Sheet>
    </div>
  );
}
