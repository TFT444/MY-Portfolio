import type { CaseStudy as CS } from "@/lib/caseStudies";
import { IconExternalLink, IconBrandGithub, IconFileText, IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-10 border-t" style={{ borderColor: "var(--border)" }}>
      <h2 className="display text-2xl md:text-3xl mb-6">
        {title}
        <span style={{ color: "var(--accent)" }}>.</span>
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((p) => (
        <li key={p} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--muted)" }}>
          <span style={{ color: "var(--dim)" }}>-</span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function ThreatColumn({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-wider mb-3" style={{ color: "var(--accent-2)" }}>{label}</h3>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i} className="text-sm" style={{ color: "var(--muted)" }}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudy({ cs }: { cs: CS }) {
  return (
    <main className="mx-auto max-w-4xl px-5 md:px-8 py-16 md:py-24">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-wider mb-10"
        style={{ color: "var(--muted)" }}
      >
        <IconArrowLeft size={14} /> Back to portfolio
      </Link>

      <p className="text-xs uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>
        {cs.org} · {cs.classification}
      </p>
      <h1 className="display text-4xl md:text-6xl mb-4">
        {cs.name}
        <span style={{ color: "var(--accent)" }}>.</span>
      </h1>
      <p className="text-sm uppercase tracking-wider mb-4" style={{ color: "var(--accent-2)" }}>{cs.role}</p>
      <p className="text-base md:text-lg max-w-2xl" style={{ color: "var(--muted)" }}>{cs.oneLiner}</p>

      <div className="flex flex-wrap gap-3 mt-6">
        <a href={cs.github} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.5rem 0.85rem" }}>
          <IconBrandGithub size={15} /> Repository
        </a>
        {cs.live && (
          <a href={cs.live} target="_blank" rel="noopener noreferrer" className="btn btn-accent" style={{ padding: "0.5rem 0.85rem" }}>
            <IconExternalLink size={15} /> Live demo
          </a>
        )}
        {cs.doi && (
          <a href={cs.doi} target="_blank" rel="noopener noreferrer" className="btn" style={{ padding: "0.5rem 0.85rem" }}>
            <IconFileText size={15} /> Publication (DOI)
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {cs.tags.map((t) => (
          <span key={t} className="chip text-xs">{t}</span>
        ))}
      </div>

      <Block title="Executive summary">
        <div className="space-y-4 max-w-2xl">
          {cs.summary.map((p) => (
            <p key={p} className="text-sm md:text-base leading-relaxed" style={{ color: "var(--muted)" }}>{p}</p>
          ))}
        </div>
      </Block>

      <Block title="What I did">
        <Bullets items={cs.responsibilities} />
      </Block>

      <Block title={cs.architecture.title}>
        <ol className="grid gap-3 md:grid-cols-2">
          {cs.architecture.nodes.map((n, i) => (
            <li key={n.label} className="card p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs" style={{ color: "var(--accent)" }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>{n.label}</span>
              </div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>{n.desc}</p>
            </li>
          ))}
        </ol>
        {cs.architecture.note && (
          <p className="text-xs mt-4" style={{ color: "var(--dim)" }}>{cs.architecture.note}</p>
        )}
      </Block>

      <Block title="Threat model">
        <div className="grid gap-8 md:grid-cols-2">
          <ThreatColumn label="Assets" items={cs.threatModel.assets} />
          <ThreatColumn label="Threat actors" items={cs.threatModel.actors} />
          <ThreatColumn label="Trust boundaries" items={cs.threatModel.boundaries} />
          <ThreatColumn label="Attack surfaces" items={cs.threatModel.surfaces} />
          <ThreatColumn label="Mitigations" items={cs.threatModel.mitigations} />
          <ThreatColumn label="Residual risk" items={cs.threatModel.residual} />
        </div>
      </Block>

      <Block title="Engineering implementation">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xs uppercase tracking-wider mb-3" style={{ color: "var(--accent-2)" }}>Stack</h3>
            <div className="flex flex-wrap gap-2">
              {cs.implementation.stack.map((s) => <span key={s} className="chip text-xs">{s}</span>)}
            </div>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wider mb-3" style={{ color: "var(--accent-2)" }}>Security controls</h3>
            <ul className="space-y-2">
              {cs.implementation.controls.map((c) => <li key={c} className="text-sm" style={{ color: "var(--muted)" }}>{c}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wider mb-3" style={{ color: "var(--accent-2)" }}>Key decisions</h3>
            <ul className="space-y-2">
              {cs.implementation.decisions.map((d) => <li key={d} className="text-sm" style={{ color: "var(--muted)" }}>{d}</li>)}
            </ul>
          </div>
        </div>
      </Block>

      <Block title="Testing and validation">
        <Bullets items={cs.testing} />
      </Block>

      <Block title="Measurable outcomes">
        <div className="grid gap-4 md:grid-cols-2">
          {cs.outcomes.map((o) => (
            <div key={o.metric} className="card p-5">
              <div className="display text-lg mb-1" style={{ color: "var(--text)" }}>{o.metric}</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>{o.context}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Engineering evidence">
        <div className="space-y-px">
          {cs.evidence.map((e) => (
            <a
              key={e.url}
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-center justify-between gap-4 py-3 px-4"
            >
              <span className="text-sm" style={{ color: "var(--text)" }}>{e.label}</span>
              <span className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] uppercase tracking-wider" style={{ color: "var(--dim)" }}>{e.type}</span>
                <IconExternalLink size={14} style={{ color: "var(--accent)" }} />
              </span>
            </a>
          ))}
        </div>
      </Block>

      <Block title="Limitations and honest scope">
        <Bullets items={cs.limitations} />
      </Block>

      <div className="border-t pt-10 mt-4" style={{ borderColor: "var(--border)" }}>
        <Link href="/#projects" className="inline-flex items-center gap-2 text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          <IconArrowLeft size={14} /> Back to portfolio
        </Link>
      </div>
    </main>
  );
}
