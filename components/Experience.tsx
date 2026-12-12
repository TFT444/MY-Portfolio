/* eslint-disable @next/next/no-img-element */
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Job = (typeof experience)[number];

function Logo({ job }: { job: Job }) {
  return (
    <div
      className="shrink-0 flex items-center justify-center overflow-hidden"
      style={{
        width: 40,
        height: 40,
        border: "1px solid var(--border-hover)",
        background: "var(--card-2)",
      }}
    >
      {"logo" in job && job.logo ? (
        <img src={job.logo as string} alt={job.company} className="w-full h-full object-contain p-1" />
      ) : (
        <span className="display text-sm" style={{ color: "var(--accent)" }}>
          {job.initials}
        </span>
      )}
    </div>
  );
}

function Bullets({ points, cols = 1 }: { points: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={cols === 2 ? "grid md:grid-cols-2 gap-x-8 gap-y-3" : "space-y-3"}>
      {points.map((p) => (
        <li key={p} className="flex gap-3 text-sm" style={{ color: "var(--muted)" }}>
          <span style={{ color: "var(--dim)" }}>-</span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  const [featured, ...rest] = experience;

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="03"
          kicker="SECTION_03"
          title="Experience"
          subtitle="Where I build security, in the open and on the job."
        />

        {/* Featured role, full width */}
        <Reveal>
          <div className="card p-6 md:p-8 mb-5">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3 min-w-0">
                <Logo job={featured} />
                <div className="min-w-0">
                  <h3 className="display text-lg md:text-2xl">{featured.company}</h3>
                  <p className="text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                    {featured.role}
                  </p>
                </div>
              </div>
              <p className="text-xs uppercase tracking-wider shrink-0 text-right" style={{ color: "var(--accent-2)" }}>
                {featured.period}
              </p>
            </div>
            <Bullets points={featured.points} cols={2} />
          </div>
        </Reveal>

        {/* Remaining roles in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((job, i) => (
            <Reveal key={job.company} delay={(i % 2) * 0.08}>
              <div className="card h-full p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Logo job={job} />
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

                <Bullets points={job.points} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
