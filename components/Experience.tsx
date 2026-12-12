/* eslint-disable @next/next/no-img-element */
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="03"
          kicker="SECTION_03"
          title="Experience"
          subtitle="Where I build security, in the open and on the job."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={(i % 2) * 0.08}>
              <div className="card h-full p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="shrink-0 flex items-center justify-center overflow-hidden"
                    style={{
                      width: 40,
                      height: 40,
                      border: "1px solid var(--border-hover)",
                      background: "var(--card-2)",
                    }}
                  >
                    {job.logo ? (
                      <img src={job.logo} alt={job.company} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="display text-sm" style={{ color: "var(--accent)" }}>
                        {job.initials}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="display text-base md:text-lg truncate">{job.company}</h3>
                    <p className="text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                      {job.role}
                    </p>
                  </div>
                </div>

                <p className="text-xs uppercase tracking-wider mb-4" style={{ color: "var(--accent-2)" }}>
                  {job.period}
                </p>

                <ul className="space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm" style={{ color: "var(--muted)" }}>
                      <span style={{ color: "var(--dim)" }}>-</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
