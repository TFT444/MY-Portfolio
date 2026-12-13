import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowLeft, IconExternalLink } from "@tabler/icons-react";

const SITE = "https://tanvirfarhad.vercel.app";

export const metadata: Metadata = {
  title: "Engineering Evidence | Tanvir Farhad",
  description:
    "Verifiable engineering evidence for Tanvir Farhad across cloud security, AI security, DevSecOps, vulnerability management, detection engineering, and technical research.",
  alternates: { canonical: "/evidence" },
  openGraph: {
    title: "Engineering Evidence | Tanvir Farhad",
    description: "Verifiable security engineering evidence across cloud, AI, DevSecOps, and detection.",
    url: `${SITE}/evidence`,
    type: "website",
  },
};

type Item = {
  title: string;
  project: string;
  skill: string;
  explanation: string;
  type: string;
  url: string;
  outcome: string;
};

const evidence: { domain: string; items: Item[] }[] = [
  {
    domain: "Open-source contributions",
    items: [
      {
        title: "OWASP OpenShield (Lead Maintainer, scanner and AI)",
        project: "OpenShield",
        skill: "Open-source security engineering",
        explanation: "Lead maintainer of the scanner engine and AI layer since the project's first week.",
        type: "Repository",
        url: "https://github.com/OWASP/openshield",
        outcome: "Ongoing maintainership: rules, AI layer, CI/CD, PR review.",
      },
      {
        title: "PR #397: CSPM AI agent",
        project: "OpenShield",
        skill: "AI security engineering",
        explanation: "Designed and merged the retrieval-augmented CSPM AI agent with guardrails.",
        type: "Pull request",
        url: "https://github.com/OWASP/openshield/pull/397",
        outcome: "Merged agent, tools, and guardrails modules.",
      },
    ],
  },
  {
    domain: "Cloud security",
    items: [
      {
        title: "Azure CSPM rule library",
        project: "OpenShield",
        skill: "Cloud Security Posture Management",
        explanation: "155+ Azure rules across storage, network, identity, AKS, Key Vault, and post-quantum crypto.",
        type: "Source",
        url: "https://github.com/OWASP/openshield/tree/main/scanner/rules",
        outcome: "Misconfiguration and compliance detection, mapped to CIS, NIST CSF, ISO 27001, SOC 2.",
      },
    ],
  },
  {
    domain: "AI security",
    items: [
      {
        title: "CSPM AI agent (api/agent)",
        project: "OpenShield",
        skill: "LLM and agent security",
        explanation: "RAG agent over MCP with prompt-injection and output guardrails (OWASP LLM01, LLM05).",
        type: "Source",
        url: "https://github.com/OWASP/openshield/tree/main/api/agent",
        outcome: "Agent, tools, and guardrails modules in production branch.",
      },
      {
        title: "DUSK: runtime behavioural gate for AI agents",
        project: "DUSK",
        skill: "AI agent runtime security",
        explanation: "Authorises each proposed agent action against a per-agent baseline; fail-closed enforce mode.",
        type: "Repository",
        url: "https://github.com/ShieldTech-Ltd/DUSK",
        outcome: "Control-plane, CLI, and MCP server; MITRE ATT&CK and ATLAS mapping.",
      },
    ],
  },
  {
    domain: "DevSecOps",
    items: [
      {
        title: "DevSecOps CI/CD pipeline",
        project: "OpenShield",
        skill: "Secure SDLC and CI/CD security",
        explanation: "Bandit, Semgrep, CodeQL, Gitleaks, pip-audit, Syft SBOM, and Trivy on every change.",
        type: "CI/CD",
        url: "https://github.com/OWASP/openshield/blob/main/.github/workflows/ci.yml",
        outcome: "Security gates block merge rather than warn.",
      },
    ],
  },
  {
    domain: "Vulnerability management",
    items: [
      {
        title: "Dependency vulnerability remediation",
        project: "OpenShield",
        skill: "Vulnerability management",
        explanation: "Triaged and patched 40+ Dependabot CVEs across the dependency tree.",
        type: "Pull request",
        url: "https://github.com/OWASP/openshield/pull/428",
        outcome: "Reduced dependency risk; SCA runs continuously in CI.",
      },
    ],
  },
  {
    domain: "Detection engineering",
    items: [
      {
        title: "RetailShield Sentinel content pack",
        project: "RetailShield",
        skill: "Detection-as-Code and SIEM",
        explanation: "19 KQL detection rules and 8 SOAR playbooks for UK retail threat scenarios.",
        type: "Repository",
        url: "https://github.com/TFT444/RetailShield",
        outcome: "Validated in a live Sentinel workspace; published with a DOI.",
      },
      {
        title: "Active Directory attack and detection lab",
        project: "Lab",
        skill: "Threat detection and SIEM",
        explanation: "Executed 5 ATT&CK techniques, then built the detection; 4,354+ Sysmon events into Splunk.",
        type: "Repository",
        url: "https://github.com/TFT444/Active-Directory-Attack-Detection-Lab",
        outcome: "Detection coverage for the executed techniques (simulated lab).",
      },
    ],
  },
  {
    domain: "Technical research",
    items: [
      {
        title: "DUSK: Evidence-Aware Authorization for AI Agent Actions",
        project: "DUSK",
        skill: "Security research",
        explanation: "Write-up of the DUSK authorisation and contract-bound execution model.",
        type: "Publication (DOI)",
        url: "https://doi.org/10.5281/zenodo.24357334",
        outcome: "Self-archived on Zenodo (not peer-reviewed).",
      },
      {
        title: "RetailShield: Sentinel-Native Detection and Response Content Pack",
        project: "RetailShield",
        skill: "Security research",
        explanation: "Write-up of the RetailShield detection and response content pack.",
        type: "Publication (DOI)",
        url: "https://doi.org/10.5281/zenodo.20608262",
        outcome: "Self-archived on Zenodo (not peer-reviewed).",
      },
    ],
  },
];

export default function EvidencePage() {
  return (
    <main className="mx-auto max-w-4xl px-5 md:px-8 py-16 md:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-wider mb-10"
        style={{ color: "var(--muted)" }}
      >
        <IconArrowLeft size={14} /> Back to portfolio
      </Link>

      <h1 className="display text-4xl md:text-6xl mb-4">
        Engineering Evidence
        <span style={{ color: "var(--accent)" }}>.</span>
      </h1>
      <p className="text-base max-w-2xl mb-8" style={{ color: "var(--muted)" }}>
        A central place to verify what I have actually built and contributed. Every item links to a repository,
        pull request, workflow, or publication. Figures that come from labs or validation environments say so.
      </p>

      <nav aria-label="Evidence domains" className="flex flex-wrap gap-2 mb-12">
        {evidence.map((d) => (
          <a key={d.domain} href={`#${d.domain.replace(/\s+/g, "-").toLowerCase()}`} className="chip text-xs">
            {d.domain}
          </a>
        ))}
      </nav>

      <div className="space-y-12">
        {evidence.map((d) => (
          <section key={d.domain} id={d.domain.replace(/\s+/g, "-").toLowerCase()}>
            <h2 className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--accent)" }}>{d.domain}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {d.items.map((it) => (
                <a
                  key={it.title}
                  href={it.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card p-5 block"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>{it.title}</h3>
                    <IconExternalLink size={15} style={{ color: "var(--accent)" }} className="shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>{it.explanation}</p>
                  <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wider" style={{ color: "var(--dim)" }}>
                    <span>{it.project}</span>
                    <span>·</span>
                    <span>{it.skill}</span>
                    <span>·</span>
                    <span>{it.type}</span>
                  </div>
                  <p className="text-xs mt-2" style={{ color: "var(--accent-2)" }}>{it.outcome}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
