import { labProjects } from "@/lib/data";
import { IconBrandGithub } from "@tabler/icons-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Labs() {
  return (
    <section id="labs" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="05"
          kicker="SECTION_05"
          title="Labs"
          subtitle="Hands-on SOC, detection, and malware-analysis labs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {labProjects.map((lab, i) => (
            <Reveal key={lab.name} delay={(i % 3) * 0.06}>
              <a
                href={lab.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card h-full p-5 flex flex-col group"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-sm font-semibold leading-snug tracking-wide" style={{ color: "var(--text)" }}>
                    {lab.name}
                  </h3>
                  <IconBrandGithub size={16} className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
                  {lab.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {lab.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[0.65rem] uppercase tracking-wide px-2 py-0.5"
                      style={{ border: "1px solid var(--border)", color: "var(--dim)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
