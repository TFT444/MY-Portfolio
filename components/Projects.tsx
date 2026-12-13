import { officialProjects } from "@/lib/data";
import { IconExternalLink, IconBrandGithub, IconBook, IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Project = (typeof officialProjects)[number];

function Stats({ stats }: { stats?: string[] }) {
  if (!stats) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {stats.map((s) => (
        <span key={s} className="chip">
          {s}
        </span>
      ))}
    </div>
  );
}

function Actions({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={`/projects/${p.name.toLowerCase()}`} className="btn btn-accent" style={{ padding: "0.5rem 0.85rem" }}>
        <IconArrowRight size={14} /> Case Study
      </Link>
      {"live" in p && p.live && (
        <a href={p.live as string} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.5rem 0.85rem" }}>
          <IconExternalLink size={14} /> Live Demo
        </a>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.5rem 0.85rem" }}>
          <IconBrandGithub size={14} /> Code
        </a>
      )}
      {"doi" in p && p.doi && (
        <a href={p.doi as string} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.5rem 0.85rem" }}>
          <IconBook size={14} /> DOI
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [featured, ...rest] = officialProjects;

  return (
    <section id="projects" className="grid-bg relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="04"
          title="Projects"
          subtitle="Flagship open-source security work."
        />

        {/* Featured flagship card, full width */}
        <Reveal>
          <div className="card p-6 md:p-10 mb-5">
            <div className="flex items-center justify-between mb-5">
              <span className="kicker" style={{ letterSpacing: "0.2em" }}>
                [PROJ_001] // FEATURED
              </span>
              <span className="text-xs uppercase tracking-wider" style={{ color: "var(--dim)" }}>
                {featured.org}
              </span>
            </div>

            <div className="grid md:grid-cols-5 gap-6 md:gap-10">
              <div className="md:col-span-3">
                <h3 className="display text-3xl md:text-5xl mb-1">{featured.name}</h3>
                <p className="text-xs uppercase tracking-wider mb-5" style={{ color: "var(--accent-2)" }}>
                  {featured.role}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {featured.description}
                </p>
              </div>
              <div className="md:col-span-2 flex flex-col justify-between gap-6">
                <Stats stats={featured.stats} />
                <Actions p={featured} />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Remaining projects in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.08}>
              <div className="card h-full p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="kicker" style={{ letterSpacing: "0.2em" }}>
                    [PROJ_{String(i + 2).padStart(3, "0")}]
                  </span>
                  <span className="text-xs uppercase tracking-wider" style={{ color: "var(--dim)" }}>
                    {p.org}
                  </span>
                </div>

                <h3 className="display text-2xl md:text-3xl mb-1">{p.name}</h3>
                <p className="text-xs uppercase tracking-wider mb-4" style={{ color: "var(--accent-2)" }}>
                  {p.role}
                </p>

                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--muted)" }}>
                  {p.description}
                </p>

                <div className="mb-5">
                  <Stats stats={p.stats} />
                </div>

                <div className="mt-auto pt-2">
                  <Actions p={p} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
