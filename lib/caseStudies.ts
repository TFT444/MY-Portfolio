// Single source of truth for the dedicated project case studies.
// Every claim here is grounded in the repositories and publications linked in
// `evidence`. Metrics state their context. Limitations are genuine.

export type EvidenceLink = { label: string; url: string; type: string };

export type CaseStudy = {
  slug: string;
  name: string;
  org: string;
  role: string;
  classification: string;
  oneLiner: string;
  live?: string;
  github: string;
  doi?: string;
  summary: string[];
  responsibilities: string[];
  architecture: { title: string; nodes: { label: string; desc: string }[]; note?: string };
  threatModel: {
    assets: string[];
    actors: string[];
    boundaries: string[];
    surfaces: string[];
    mitigations: string[];
    residual: string[];
  };
  implementation: { stack: string[]; controls: string[]; decisions: string[] };
  testing: string[];
  outcomes: { metric: string; context: string }[];
  evidence: EvidenceLink[];
  limitations: string[];
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "openshield",
    name: "OWASP OpenShield",
    org: "OWASP",
    role: "Lead Maintainer, Scanner Rules and AI",
    classification: "Open-source security engineering",
    oneLiner:
      "Open-source Azure Cloud Security Posture Management platform. I lead the scanner engine and the AI layer.",
    live: "https://openshield-gules.vercel.app",
    github: "https://github.com/OWASP/openshield",
    summary: [
      "OpenShield is an open-source Cloud Security Posture Management (CSPM) platform for Microsoft Azure. It scans an Azure estate for misconfigurations and compliance gaps, maps findings to recognised control frameworks, and surfaces prioritised, remediable results.",
      "I am the lead maintainer of the scanner engine and the AI layer. I joined in the project's first week and own rule development, the DevSecOps CI/CD pipeline, security-related pull request review, dependency vulnerability remediation, and the CSPM AI integration. The project has an overall project lead; my authority is scoped to those areas.",
    ],
    responsibilities: [
      "Authored Azure CSPM rules across storage, network, identity, AKS, Key Vault, and post-quantum cryptography.",
      "Own the DevSecOps CI/CD pipeline: SAST, secrets scanning, SCA, SBOM, and container scanning on every change.",
      "Triage and patch dependency vulnerabilities (40+ Dependabot CVEs across the tree).",
      "Review contributor pull requests, request changes on security grounds, and merge approved work.",
      "Built the CSPM AI agent: a retrieval-augmented agent over MCP with prompt-injection and output guardrails.",
      "Map rules to CIS, NIST CSF, ISO 27001, and SOC 2 controls.",
    ],
    architecture: {
      title: "How a scan flows through OpenShield",
      nodes: [
        { label: "Azure estate", desc: "Subscriptions, resources, and identity read via the Azure SDK." },
        { label: "Scanner engine", desc: "Rule set evaluates each resource for misconfiguration and compliance gaps." },
        { label: "Rule library", desc: "155+ Azure rules mapped to CIS, NIST CSF, ISO 27001, SOC 2." },
        { label: "Findings + attack paths", desc: "Prioritised findings, compliance mapping, and resource-graph attack paths." },
        { label: "CSPM AI agent", desc: "RAG agent over MCP answers questions and explains findings, behind guardrails." },
        { label: "DevSecOps CI/CD", desc: "Every change gated by SAST, SCA, secrets, SBOM, and container scanning." },
      ],
      note: "The AI agent and CI/CD pipeline are the two areas I own end to end.",
    },
    threatModel: {
      assets: [
        "Customer Azure configuration and posture data",
        "Scan findings (sensitive security context)",
        "The AI agent's model prompts and tool access",
      ],
      actors: [
        "Malicious or compromised contributor (supply chain)",
        "Prompt-injection via untrusted finding content fed to the AI agent",
        "Dependency with a known CVE",
      ],
      boundaries: [
        "Untrusted PR code vs trusted main branch",
        "User input and retrieved data vs the LLM",
        "Scanner read access vs customer tenant",
      ],
      surfaces: [
        "CI/CD pipeline and build dependencies",
        "AI agent tool calls over MCP",
        "Third-party Python dependencies",
      ],
      mitigations: [
        "SAST (Bandit, Semgrep, CodeQL), secrets scanning (Gitleaks), SCA (pip-audit), SBOM (Syft), container scanning (Trivy) on every change",
        "Prompt-injection and output guardrails on the AI agent (OWASP LLM01 and LLM05)",
        "Security-focused PR review and DCO sign-off",
        "Dependency review and prompt Dependabot remediation",
      ],
      residual: [
        "Guardrails reduce but do not eliminate prompt-injection risk.",
        "A novel zero-day in a transitive dependency can land before an advisory exists.",
      ],
    },
    implementation: {
      stack: ["Python", "Azure SDK", "MCP", "GitHub Actions", "Docker"],
      controls: [
        "Bandit, Semgrep, CodeQL (SAST)",
        "Gitleaks (secrets)",
        "pip-audit (SCA), Syft (SBOM), Trivy (container)",
        "Dependency review, DCO",
        "AI prompt-injection and output guardrails",
      ],
      decisions: [
        "Rule-as-code: each Azure check is a small, testable unit mapped to controls.",
        "Guardrails sit between retrieved content and the model, not only on the output.",
        "Security gates block merge rather than warn, so regressions cannot land silently.",
      ],
    },
    testing: [
      "CI runs the full SAST, SCA, secrets, SBOM, and container scanning suite on every push and pull request.",
      "Scanner rules have unit tests validating detection logic.",
      "The CSPM AI agent has a test suite covering tool use and guardrail behaviour.",
    ],
    outcomes: [
      { metric: "155+ Azure CSPM rules", context: "In the scanner rule library (repository scanner/rules); mapped to CIS, NIST CSF, ISO 27001, SOC 2." },
      { metric: "40+ dependency CVEs remediated", context: "Dependabot advisories triaged and patched across the dependency tree." },
      { metric: "8-tool DevSecOps pipeline", context: "Bandit, Semgrep, CodeQL, Gitleaks, pip-audit, Syft, Trivy, dependency review, running in CI." },
      { metric: "RAG AI agent shipped", context: "api/agent: agent, tools, and guardrails modules; merged via pull request." },
    ],
    evidence: [
      { label: "OWASP OpenShield repository", url: "https://github.com/OWASP/openshield", type: "Repository" },
      { label: "Scanner rule library (scanner/rules)", url: "https://github.com/OWASP/openshield/tree/main/scanner/rules", type: "Source" },
      { label: "CSPM AI agent (api/agent)", url: "https://github.com/OWASP/openshield/tree/main/api/agent", type: "Source" },
      { label: "DevSecOps CI workflow (ci.yml)", url: "https://github.com/OWASP/openshield/blob/main/.github/workflows/ci.yml", type: "CI/CD" },
      { label: "PR #397: CSPM AI agent", url: "https://github.com/OWASP/openshield/pull/397", type: "Pull request" },
      { label: "PR #428: dependency vulnerability fixes", url: "https://github.com/OWASP/openshield/pull/428", type: "Pull request" },
      { label: "Live demo", url: "https://openshield-gules.vercel.app", type: "Deployment" },
    ],
    limitations: [
      "OpenShield is an open-source project, not a commercial production deployment I operate.",
      "My role is scoped to scanner rules, the AI layer, and DevSecOps; there is a separate overall project lead.",
      "OWASP project status does not imply organisational endorsement of individual contributors.",
    ],
    tags: ["Azure", "CSPM", "Python", "DevSecOps", "AI Security", "CIS", "NIST", "ISO 27001"],
  },
  {
    slug: "dusk",
    name: "DUSK",
    org: "ShieldTech-Ltd",
    role: "Founder and Lead Engineer",
    classification: "Independent security research and engineering",
    oneLiner:
      "A vendor-neutral runtime behavioural gate for autonomous AI agents. It authorises each proposed agent action before it runs.",
    github: "https://github.com/ShieldTech-Ltd/DUSK",
    doi: "https://doi.org/10.5281/zenodo.24357334",
    summary: [
      "DUSK is an independent research and engineering project that sits between an autonomous AI agent and the actions it wants to take. It judges each proposed action against a per-agent behavioural baseline and a contract, so it can catch prompt injection, agent impersonation, and scope creep even when the agent's credentials are valid.",
      "It runs in watch mode or fail-closed enforce mode, issues signed action permits with replay protection and redacted audit records, and maps detections to MITRE ATT&CK and ATLAS. It ships with a control-plane service, a CLI, and an MCP server. A write-up is archived on Zenodo with a DOI.",
    ],
    responsibilities: [
      "Designed and built the runtime behavioural gate, per-agent baselines, and contract-bound execution model.",
      "Implemented signed action permits with replay protection and redacted audit logging.",
      "Built the control-plane service, CLI, and MCP server.",
      "Co-built the Superlinked SIE agent-action-monitor example.",
      "Built a Cloudflare Worker edge gateway that became the basis of a Cloudflare proposal.",
      "Mapped detections to MITRE ATT&CK and ATLAS; authored the Zenodo write-up.",
    ],
    architecture: {
      title: "How DUSK authorises an agent action",
      nodes: [
        { label: "AI agent", desc: "Proposes an action (tool call, API request, command)." },
        { label: "DUSK gate", desc: "Evaluates the action against the per-agent baseline and contract." },
        { label: "Decision", desc: "Allow, or in enforce mode block (fail-closed) on anomaly." },
        { label: "Signed permit", desc: "Allowed actions get a signed permit with replay protection." },
        { label: "Audit record", desc: "Redacted, tamper-evident record for every decision." },
        { label: "Detections", desc: "Mapped to MITRE ATT&CK and ATLAS." },
      ],
      note: "Enforce mode fails closed: if the gate cannot authorise an action, the action does not run.",
    },
    threatModel: {
      assets: [
        "The systems and data the agent can act on",
        "Agent credentials and tool access",
        "The audit trail of agent decisions",
      ],
      actors: [
        "Prompt-injection attacker steering the agent",
        "A compromised or impersonated agent with valid credentials",
        "An agent exceeding its intended scope",
      ],
      boundaries: [
        "The agent vs the systems it acts on",
        "Proposed action vs executed action",
        "Agent identity vs granted authority",
      ],
      surfaces: ["Agent tool calls", "MCP interface", "The edge gateway"],
      mitigations: [
        "Per-agent behavioural baseline detects deviation from normal behaviour",
        "Fail-closed enforce mode blocks unauthorised actions",
        "Signed permits with replay protection",
        "Redacted, tamper-evident audit logging",
      ],
      residual: [
        "A baseline can be evaded by an attacker who stays within learned-normal behaviour.",
        "DUSK is research-grade, not a hardened commercial product.",
      ],
    },
    implementation: {
      stack: ["Python", "Postgres", "JWKS", "MCP", "Cloudflare Workers", "Superlinked"],
      controls: [
        "Behavioural baselining per agent",
        "Contract-bound execution",
        "Signed action permits, replay protection",
        "Redacted audit records",
      ],
      decisions: [
        "Fail-closed by default in enforce mode: safety over availability.",
        "Vendor-neutral: works across agent frameworks rather than tied to one.",
        "Permits are signed so a decision cannot be forged or replayed.",
      ],
    },
    testing: [
      "Watch mode lets the gate observe and score actions without blocking, for baseline building and validation.",
      "The repository includes a lab and an agent harness for exercising the gate.",
      "Detections are mapped to MITRE ATT&CK and ATLAS techniques for coverage reasoning.",
    ],
    outcomes: [
      { metric: "Runtime gate, two modes", context: "Watch and fail-closed enforce, implemented in the control plane." },
      { metric: "MITRE ATT&CK + ATLAS mapping", context: "Detections mapped for coverage reasoning." },
      { metric: "Control-plane, CLI, MCP server", context: "Three delivery surfaces in the repository." },
      { metric: "Published with a DOI", context: "Self-archived write-up on Zenodo (not peer-reviewed)." },
    ],
    evidence: [
      { label: "DUSK repository", url: "https://github.com/ShieldTech-Ltd/DUSK", type: "Repository" },
      { label: "Zenodo publication (DOI)", url: "https://doi.org/10.5281/zenodo.24357334", type: "Publication" },
    ],
    limitations: [
      "DUSK is independent research and engineering, not a commercial production deployment.",
      "The Zenodo write-up is self-archived and has not been peer-reviewed.",
      "Behavioural detection has known evasion limits and is one layer, not a complete defence.",
    ],
    tags: ["AI Security", "Runtime Security", "MCP", "MITRE ATT&CK", "MITRE ATLAS", "Cloudflare Workers"],
  },
  {
    slug: "retailshield",
    name: "RetailShield",
    org: "TFT444",
    role: "Founder",
    classification: "Detection engineering and security operations",
    oneLiner:
      "A Microsoft Sentinel detection and response content pack for UK retail: KQL detections, SOAR playbooks, and a coverage matrix.",
    github: "https://github.com/TFT444/RetailShield",
    doi: "https://doi.org/10.5281/zenodo.20608262",
    summary: [
      "RetailShield is a Sentinel-native detection and response content pack aimed at UK retail threat scenarios. It provides Detection-as-Code (KQL analytics rules) and automated SOAR response playbooks, mapped to MITRE ATT&CK.",
      "It covers phishing, point-of-sale fraud, ransomware, credential stuffing, and data exfiltration. It was deployed to a live Sentinel workspace for validation and is archived on Zenodo with a DOI.",
    ],
    responsibilities: [
      "Authored 19 KQL detection rules mapped to MITRE ATT&CK techniques.",
      "Built 8 automated SOAR playbooks on Azure Logic Apps for triage, enrichment, and containment.",
      "Built the detection coverage matrix (technique, data source, logic, severity, validation, response).",
      "Deployed and validated the content pack in a live Sentinel workspace.",
      "Authored the Zenodo write-up.",
    ],
    architecture: {
      title: "RetailShield detection and response flow",
      nodes: [
        { label: "Retail telemetry", desc: "Identity, endpoint, and POS logs ingested into Sentinel." },
        { label: "KQL analytics rules", desc: "19 Detection-as-Code rules evaluate telemetry for threats." },
        { label: "Sentinel incident", desc: "Matches raise incidents mapped to MITRE ATT&CK." },
        { label: "SOAR playbooks", desc: "8 Logic Apps automate triage, enrichment, and containment." },
        { label: "Coverage matrix", desc: "Technique, data source, logic, severity, validation, response." },
      ],
    },
    threatModel: {
      assets: ["Retail identity and payment systems", "POS infrastructure", "Customer data"],
      actors: ["Phishing and credential-stuffing attackers", "Ransomware operators", "Insider or fraud at the POS"],
      boundaries: ["External attacker vs retail network", "Alert vs automated response", "Detection vs false positive"],
      surfaces: ["Email and identity", "Point-of-sale systems", "Exfiltration channels"],
      mitigations: [
        "KQL detections for phishing, POS fraud, ransomware, credential stuffing, exfiltration",
        "Automated SOAR triage, enrichment, and containment",
        "MITRE ATT&CK mapping for coverage reasoning",
      ],
      residual: ["Detection coverage is scenario-scoped, not exhaustive.", "Tuning is required per real environment."],
    },
    implementation: {
      stack: ["Microsoft Sentinel", "KQL", "Azure Logic Apps", "Detection-as-Code"],
      controls: ["19 KQL analytics rules", "8 SOAR playbooks", "MITRE ATT&CK mapping"],
      decisions: [
        "Detection-as-Code so rules are reviewable and version-controlled.",
        "Automate response for the highest-volume, lowest-ambiguity actions first.",
      ],
    },
    testing: [
      "Deployed to a live Microsoft Sentinel workspace for validation.",
      "Detections validated against the mapped scenarios; results are from a validation workspace, not a production SOC.",
    ],
    outcomes: [
      { metric: "19 KQL detection rules", context: "Covering phishing, POS fraud, ransomware, credential stuffing, exfiltration." },
      { metric: "8 SOAR playbooks", context: "Automated triage, enrichment, containment on Azure Logic Apps." },
      { metric: "22.5 min MTTD", context: "Measured in the validation workspace; a lab figure, not a production SOC metric." },
      { metric: "Published with a DOI", context: "Self-archived on Zenodo." },
    ],
    evidence: [
      { label: "RetailShield repository", url: "https://github.com/TFT444/RetailShield", type: "Repository" },
      { label: "Zenodo publication (DOI)", url: "https://doi.org/10.5281/zenodo.20608262", type: "Publication" },
    ],
    limitations: [
      "Metrics come from a validation workspace, not an operational SOC.",
      "The Zenodo write-up is self-archived and not peer-reviewed.",
      "Detection coverage is scenario-scoped and needs tuning per environment.",
    ],
    tags: ["Microsoft Sentinel", "KQL", "SOAR", "Detection Engineering", "MITRE ATT&CK", "Azure Logic Apps"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
