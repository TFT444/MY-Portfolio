import type { Metadata } from "next";
import Link from "next/link";
import {
  profile,
  experience,
  officialProjects,
  skills,
  certifications,
  publications,
} from "@/lib/data";
import { IconArrowLeft, IconDownload } from "@tabler/icons-react";

const SITE = "https://tanvirfarhad.vercel.app";

export const metadata: Metadata = {
  title: "Resume | Tanvir Farhad, Cloud & AI Security Engineer",
  description:
    "Machine-readable resume for Tanvir Farhad: Cloud and AI Security Engineer. Skills, experience, open-source security engineering, projects, education, certifications, and publications.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume | Tanvir Farhad, Cloud & AI Security Engineer",
    description: "Cloud and AI Security Engineer. Skills, experience, projects, education, certifications.",
    url: `${SITE}/resume`,
    type: "profile",
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-6 border-t" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--accent)" }}>{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl px-5 md:px-8 py-12 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-wider mb-8 print:hidden"
        style={{ color: "var(--muted)" }}
      >
        <IconArrowLeft size={14} /> Back to portfolio
      </Link>

      <header className="mb-6">
        <h1 className="display text-3xl md:text-5xl">{profile.name}</h1>
        <p className="text-sm uppercase tracking-wider mt-2" style={{ color: "var(--accent-2)" }}>{profile.title}</p>
        <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>
          {profile.location} · OWASP OpenShield Lead Maintainer · Microsoft Certified
        </p>
        <nav aria-label="Contact and links" className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm">
          <a href={`mailto:${profile.email}`} style={{ color: "var(--accent)" }}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>LinkedIn</a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 print:hidden" style={{ color: "var(--accent)" }}>
            <IconDownload size={13} /> Download CV
          </a>
        </nav>
      </header>

      <Section title="Professional summary">
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{profile.bio}</p>
      </Section>

      <Section title="Technical skills">
        <dl className="space-y-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1">
              <dt className="text-xs uppercase tracking-wider" style={{ color: "var(--accent-2)" }}>{group}</dt>
              <dd className="text-sm" style={{ color: "var(--muted)" }}>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experience">
        <div className="space-y-5">
          {experience.map((job) => (
            <article key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                  {job.role}, {job.company}
                </h3>
                <time className="text-xs" style={{ color: "var(--dim)" }}>{job.period}</time>
              </div>
              <ul className="mt-2 space-y-1">
                {job.points.map((p) => (
                  <li key={p} className="text-sm flex gap-2" style={{ color: "var(--muted)" }}>
                    <span style={{ color: "var(--dim)" }}>-</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Flagship projects">
        <div className="space-y-4">
          {officialProjects.map((p) => (
            <article key={p.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>{p.name} ({p.role})</h3>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-xs" style={{ color: "var(--accent)" }}>Repository</a>
              </div>
              <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{p.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
            BSc (Hons) Computing Systems, Ulster University
          </h3>
          <time className="text-xs" style={{ color: "var(--dim)" }}>Expected April 2027</time>
        </div>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>London, United Kingdom.</p>
      </Section>

      <Section title="Certifications and publications">
        <ul className="space-y-2">
          {certifications.map((c) => (
            <li key={c.name} className="text-sm" style={{ color: "var(--muted)" }}>
              {c.name} ({c.issuer}, {c.year})
            </li>
          ))}
        </ul>
        <ul className="space-y-2 mt-4">
          {publications.map((p) => (
            <li key={p.title} className="text-sm" style={{ color: "var(--muted)" }}>
              {p.author} ({p.year}). {p.title}. {p.publisher}.{" "}
              <a href={p.doi} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>{p.doi}</a>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
