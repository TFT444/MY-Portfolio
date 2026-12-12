import { certifications, publications } from "@/lib/data";
import { IconCertificate, IconFileText } from "@tabler/icons-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="06"
          kicker="SECTION_06"
          title="Credentials"
          subtitle="Certifications and published research."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h3 className="marker text-sm font-semibold tracking-wide mb-5 uppercase">Certifications</h3>
            <div className="space-y-px">
              {certifications.map((c) => {
                const inner = (
                  <div
                    className="flex items-center justify-between gap-4 py-4 px-4 card"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <IconCertificate size={18} style={{ color: "var(--accent)" }} className="shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm truncate" style={{ color: "var(--text)" }}>{c.name}</div>
                        <div className="text-xs" style={{ color: "var(--dim)" }}>{c.issuer}</div>
                      </div>
                    </div>
                    <span className="text-xs" style={{ color: "var(--accent-2)" }}>{c.year}</span>
                  </div>
                );
                return (
                  <Reveal key={c.name}>
                    {"file" in c && c.file ? (
                      <a href={c.file as string} target="_blank" rel="noopener noreferrer">
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="marker text-sm font-semibold tracking-wide mb-5 uppercase">Publications</h3>
            <div className="space-y-3">
              {publications.map((p) => (
                <Reveal key={p.title}>
                  <a href={p.doi} target="_blank" rel="noopener noreferrer" className="card block p-5">
                    <div className="flex items-start gap-3">
                      <IconFileText size={18} style={{ color: "var(--accent)" }} className="shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm leading-snug" style={{ color: "var(--text)" }}>{p.title}</div>
                        <div className="text-xs mt-2" style={{ color: "var(--dim)" }}>
                          {p.author} · {p.publisher} · {p.year}
                        </div>
                        <div className="text-xs mt-1 break-all" style={{ color: "var(--accent-2)" }}>{p.doi}</div>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
