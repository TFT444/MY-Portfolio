import { officialProjects } from "@/lib/data";
import { IconExternalLink, IconBrandGithub, IconBook } from "@tabler/icons-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="grid-bg relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="03"
          kicker="SECTION_03"
          title="Projects"
          subtitle="Flagship open-source security work."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {officialProjects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.08}>
              <div className="card h-full p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="kicker" style={{ letterSpacing: "0.2em" }}>
                    [PROJ_{String(i + 1).padStart(3, "0")}]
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

                {p.stats && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.stats.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-accent" style={{ padding: "0.5rem 0.85rem" }}>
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
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
