import { capabilities } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function WhatIDo() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="02"
          kicker="SECTION_02"
          title="What I Do"
          subtitle="Cloud security engineer building posture tooling, detection content, and guardrails for AI agents."
        />

        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={i * 0.05}>
              <div
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 py-10"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <div>
                  <h3 className="marker text-lg md:text-xl font-semibold tracking-wide mb-5">
                    {cap.title}
                  </h3>
                  <ul className="space-y-3">
                    {cap.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm" style={{ color: "var(--muted)" }}>
                        <span style={{ color: "var(--dim)" }}>-</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2 content-start lg:justify-end">
                  {cap.chips.map((c) => (
                    <span key={c} className="chip">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
