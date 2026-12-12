import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  const groups = Object.entries(skills);
  return (
    <section id="skills-detail" className="grid-bg relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8 relative">
        <SectionHeading
          index="05"
          kicker="SECTION_05"
          title="Stack"
          subtitle="Tools and frameworks I work with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {groups.map(([group, items], i) => (
            <Reveal key={group} delay={(i % 2) * 0.06}>
              <div style={{ borderTop: "1px solid var(--border)" }} className="pt-5">
                <h3 className="marker text-sm font-semibold tracking-wide mb-4 uppercase">
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((it) => (
                    <span key={it} className="chip">
                      {it}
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
