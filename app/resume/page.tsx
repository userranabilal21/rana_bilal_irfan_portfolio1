import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { ResumeActions } from "@/components/ui/ResumeActions";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { resume } from "@/data/resume";
import { shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-friendly resume of Rana Muhammad Bilal Irfan, junior full-stack developer and web developer in Karachi. Downloadable as a PDF generated from the same verified data as this site.",
  alternates: { canonical: "/resume" },
};

const heading = "text-[10px] font-semibold tracking-[0.22em] text-[#4d7c0f] uppercase";
const body = "text-[12.5px] leading-[1.7] text-[#22251f]";
const meta = "text-[11px] text-[#5a5e53]";

export default function ResumePage() {
  const { identity } = resume;

  return (
    <div className={cn(shell, "pt-28 pb-20 sm:pt-32 print:p-0")}>
      <div className="mb-6 flex flex-col gap-5 print:hidden">
        <Link
          href="/about"
          className="group inline-flex w-fit items-center gap-2 text-[11px] tracking-[0.18em] text-ash uppercase transition-colors hover:text-bone"
        >
          <ArrowLeft
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.8}
          />
          Back to about
        </Link>
        <ResumeActions downloadUrl={resume.resumePath} />
      </div>

      <article className="resume-sheet mx-auto w-full max-w-[50rem] rounded-[1.2rem] bg-[#f8f8f5] px-7 py-8 text-[#15170f] shadow-[0_50px_120px_-55px_rgba(0,0,0,0.95)] sm:px-11 sm:py-11 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        <header className="border-b border-black/20 pb-4">
          <h1 className="font-display text-[clamp(1.75rem,3.6vw,2.3rem)] leading-[1.05] font-semibold tracking-[-0.02em]">
            {identity.fullName}
          </h1>
          <p className="mt-1.5 text-[13px] font-medium text-[#4d7c0f]">
            {identity.title}
          </p>

          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[11.5px] text-[#33362e]">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-[#5a5e53]" strokeWidth={1.8} />
              {identity.location}
            </li>
            <li>
              <a
                href={`tel:${identity.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Phone className="size-3.5 text-[#5a5e53]" strokeWidth={1.8} />
                {identity.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${identity.email}`}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Mail className="size-3.5 text-[#5a5e53]" strokeWidth={1.8} />
                {identity.email}
              </a>
            </li>
            <li>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <LinkedinIcon className="size-3.5 text-[#5a5e53]" />
                linkedin.com/in/{identity.linkedinHandle}
              </a>
            </li>
            <li>
              <a
                href={identity.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <GithubIcon className="size-3.5 text-[#5a5e53]" />
                github.com/{identity.githubHandle}
              </a>
            </li>
          </ul>
        </header>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Professional summary</h2>
          <p className={cn("mt-2", body)}>{resume.summary}</p>
        </section>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Technical skills</h2>
          <dl className="mt-2 space-y-1">
            {resume.skillGroups.map((group) => (
              <div key={group.label} className="text-[12.5px] leading-[1.65]">
                <dt className="inline font-semibold text-[#22251f]">
                  {group.label}:{" "}
                </dt>
                <dd className="inline text-[#33362e]">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Projects</h2>
          <ul className="mt-2.5 space-y-3.5">
            {resume.projects.map((project) => (
              <li key={project.name} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-[13px] font-semibold">
                    {project.name}
                    <span className="ml-2 font-normal text-[#5a5e53]">
                      — {project.status}
                    </span>
                  </h3>
                  <Link
                    href={project.href}
                    className="text-[10.5px] text-[#4d7c0f] underline-offset-2 hover:underline print:hidden"
                  >
                    Case study
                  </Link>
                </div>
                <p className={cn("mt-1", body)}>{project.summary}</p>
                {project.tech.length > 0 ? (
                  <p className={cn("mt-1", meta)}>
                    Technologies: {project.tech.join(", ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Education</h2>
          <ul className="mt-2.5 space-y-2.5">
            {resume.education.map((entry) => (
              <li key={entry.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-[12.5px] font-semibold">
                    {entry.qualification}
                  </h3>
                  <span className={meta}>{entry.period}</span>
                </div>
                <p className={meta}>
                  {entry.institution}
                  {entry.detail ? ` — ${entry.detail}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Training</h2>
          <ul className="mt-2.5 space-y-2.5">
            {resume.training.map((entry) => (
              <li key={entry.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-[12.5px] font-semibold">
                    {entry.programme}
                  </h3>
                  <span className={meta}>{entry.period}</span>
                </div>
                <p className={meta}>
                  {entry.provider} — {entry.status}. {entry.certificate}.
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Experience</h2>
          {resume.experience.map((entry) => (
            <div key={entry.role} className="mt-2">
              <h3 className="text-[12.5px] font-semibold">
                {entry.role}
                <span className="ml-2 font-normal text-[#5a5e53]">
                  — {entry.context}, {entry.period}
                </span>
              </h3>
              <p className={cn("mt-1", body)}>{entry.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-5 resume-section">
          <h2 className={heading}>Languages</h2>
          <p className={cn("mt-2", body)}>
            {resume.languages
              .map((language) => `${language.name} — ${language.level}`)
              .join(" · ")}
          </p>
        </section>

        <footer className="mt-6 border-t border-black/15 pt-3 text-[10px] leading-relaxed break-words text-[#6a6e62]">
          This resume is generated from the same verified data files that power
          this site (<code className="break-all">{resume.resumePath}</code>).
          No employment history, client, certification or metric is claimed
          beyond what is listed.
        </footer>
      </article>
    </div>
  );
}
