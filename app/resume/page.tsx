import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import RichText from "@/components/RichText";
import { achievements, education, experience, profile, skills, summary } from "@/lib/resume";
import type { Experience } from "@/lib/resume";

export const metadata: Metadata = {
  title: `${profile.name} – Resume`,
  description: `Resume of ${profile.name}, ${profile.title}, ${profile.location}.`,
};

const hasPdf = existsSync(path.join(process.cwd(), "public", profile.resumeFile));

// How many jobs go on page 1; the rest continue on page 2.
const JOBS_ON_PAGE_ONE = 2;
const TOTAL_PAGES = 2;

/**
 * ATS parsers read the PDF's text layer. Typographic dashes, middle dots, arrows and the rupee sign
 * come out of the PDF as unreadable characters (which breaks date parsing), so the printed resume
 * uses plain ASCII equivalents.
 */
function ats(text: string) {
  return text
    .replace(/[–—]/g, "-")
    .replace(/·/g, "|")
    .replace(/→/g, "to")
    .replace(/₹\s?/g, "INR ");
}

// Palette taken from the reference resume: golden-brown headings, muted gold lines.
const brown = "text-[#7a5410]";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className={`mt-4 mb-1.5 border-b border-[#b9a27a] pb-0.5 text-[15.5px] font-bold uppercase tracking-wide ${brown}`}>
      {children}
    </h2>
  );
}

/** One A4 sheet. On screen it looks like a paper page; when printed it is exactly one PDF page. */
function Sheet({ page, children }: { page: number; children: React.ReactNode }) {
  return (
    <article className="resume-sheet relative mx-auto mb-8 h-[297mm] w-[210mm] overflow-hidden bg-white px-[14mm] pt-[11mm] pb-[16mm] font-serif text-[12.3px] leading-[1.42] text-slate-700 shadow-xl print:mb-0 print:shadow-none">
      {children}
      <footer className="absolute inset-x-[14mm] bottom-[7mm] flex justify-between border-t border-[#e5dcc8] pt-1.5 text-[10.5px] text-slate-400">
        <span>
          {profile.name} | {profile.title}
        </span>
        <span>
          Page {page} of {TOTAL_PAGES}
        </span>
      </footer>
    </article>
  );
}

function Job({ job }: { job: Experience }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-[13px] font-bold text-slate-800">
        <span>
          {ats(job.role)} <span className={brown}>| {job.client}</span>
        </span>
        <span className={brown}>{job.period && ats(job.period)}</span>
      </div>
      <p className="text-[12px] font-semibold text-slate-500">
        {job.company}
        {job.location && <span className="font-normal italic"> | {job.location}</span>}
      </p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-[#7a5410]">
        {job.highlights.map((h) => (
          <li key={h}>
            <RichText text={ats(h)} boldClassName="font-bold text-[#1f3a5f]" />
          </li>
        ))}
      </ul>
    </div>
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

      {/* ───────────── Page 1: header, summary, skills, recent experience ───────────── */}
      <Sheet page={1}>
        <header className="text-center">
          <h1 className={`text-[28px] font-bold tracking-wide ${brown}`}>{profile.name}</h1>
          <p className="mt-0.5 text-[13.5px] font-semibold text-slate-700">{profile.title}</p>
          <p className="mt-1.5 text-[12px] text-slate-700">
            {profile.location} | <a href={`mailto:${profile.email}`}>{profile.email}</a> |{" "}
            <a href={`tel:+91${profile.phone}`}>{profile.phoneDisplay}</a> |{" "}
            <a href={profile.linkedin} className={`underline ${brown}`}>
              {profile.linkedinLabel}
            </a>
          </p>
        </header>

        <Heading>Professional Summary</Heading>
        <p className="text-justify">{ats(summary.join(" "))}</p>

        <Heading>Technical Skills</Heading>
        <ul className="space-y-0.5">
          {skills.map((group) => (
            <li key={group.category}>
              <span className={`font-bold ${brown}`}>{group.category}:</span> {ats(group.items.join(", "))}
            </li>
          ))}
        </ul>

        <Heading>Work Experience</Heading>
        <div className="space-y-2.5">
          {firstJobs.map((job) => (
            <Job key={job.client} job={job} />
          ))}
        </div>
      </Sheet>

      {/* ───────────── Page 2: earlier experience, education, achievements ───────────── */}
      <Sheet page={2}>
        {remainingJobs.length > 0 && (
          <>
            <Heading>Work Experience (continued)</Heading>
            <div className="space-y-2.5">
              {remainingJobs.map((job) => (
                <Job key={job.client} job={job} />
              ))}
            </div>
          </>
        )}

        <Heading>Education</Heading>
        <ul className="space-y-1">
          {education.map((e) => (
            <li key={e.degree} className="flex justify-between gap-4">
              <span>
                <span className="font-bold text-slate-800">{e.degree}</span> | {e.institution}
              </span>
              <span className="text-slate-600">{e.year}</span>
            </li>
          ))}
        </ul>

        <Heading>Achievements</Heading>
        <ul className="space-y-1">
          {achievements.map((a) => (
            <li key={`${a.title}-${a.date}`} className="flex justify-between gap-4">
              <span>
                <span className="font-bold text-slate-800">{a.title}</span> | {profile.currentCompany}
              </span>
              <span className="text-slate-600">{a.date}</span>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  );
}
