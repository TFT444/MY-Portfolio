export const profile = {
  name: "Tanvir Farhad",
  handle: "TANVIR_FARHAD",
  title: "Cloud & AI Security Engineer",
  tagline:
    "Cloud and AI security engineer working across the defensive stack: vulnerability management, detection engineering, threat intelligence, incident response, and runtime guardrails for autonomous AI agents.",
  location: "London, UK",
  email: "tanvirfarhad007@gmail.com",
  github: "https://github.com/TFT444",
  linkedin: "https://linkedin.com/in/tanvir-farhad-466940307",
  cv: "/Tanvir-Farhad-CV.pdf",
  bio: "Final-year BSc Computing Systems student at Ulster University London and lead maintainer of the scanner engine and AI layer at OWASP OpenShield, an open-source Azure cloud security posture platform. My focus is defensive security end to end: cloud posture and vulnerability management, detection engineering and threat-informed detection (MITRE ATT&CK and ATLAS), security triage and incident response, code review, and vulnerability research. I build and ship security tooling across CSPM, SIEM detection, and AI agent safety, and I founded RetailShield and DUSK.",
};

// Honest, verifiable hero metrics (value animates from 0)
export const heroStats = [
  { prefix: "", value: 155, suffix: "", label: "Azure CSPM rules (OpenShield library)" },
  { prefix: "", value: 40, suffix: "+", label: "Dependency CVEs remediated" },
  { prefix: "", value: 51, suffix: "", label: "Scanner rules I authored" },
];

// "What I Do" capability rows
export const capabilities = [
  {
    title: "CLOUD SECURITY POSTURE (CSPM)",
    points: [
      "Lead maintainer of OpenShield's scanner engine and AI layer, since week one.",
      "155 Azure rules across storage, network, identity, AKS, Key Vault, post-quantum crypto.",
      "Vulnerability and misconfiguration detection with risk prioritisation and remediation guidance.",
      "Attack-path analysis over the cloud resource graph.",
      "Compliance mapping: CIS, NIST CSF, ISO 27001, SOC 2.",
      "DevSecOps CI/CD: SAST, secrets, SCA, SBOM, and container scanning.",
    ],
    chips: ["Azure", "Python", "CSPM", "Vulnerability Mgmt", "Attack Paths", "Remediation", "DevSecOps", "CIS", "NIST", "ISO 27001", "SOC 2"],
  },
  {
    title: "DETECTION ENGINEERING & SIEM",
    points: [
      "RetailShield: 19 KQL rules, 8 SOAR playbooks, 22.5 min MTTD.",
      "11+ SOC and SIEM labs: Sentinel, Splunk, AWS.",
      "Detections mapped to MITRE ATT&CK.",
    ],
    chips: ["Microsoft Sentinel", "KQL", "Splunk", "SOAR", "MITRE ATT&CK"],
  },
  {
    title: "AI / LLM SECURITY",
    points: [
      "DUSK: runtime behavioural gate for AI agents, per-agent baselines.",
      "Superlinked SIE example, co-built and published.",
      "Cloudflare Worker gateway, MCP, MITRE ATT&CK + ATLAS.",
    ],
    chips: ["AI Security", "MITRE ATT&CK + ATLAS", "Runtime Security", "Superlinked", "Cloudflare Workers"],
  },
];

export const officialProjects = [
  {
    name: "OpenShield",
    org: "OWASP",
    role: "Lead Maintainer · Scanner Rules & AI",
    description:
      "Open-source Azure Cloud Security Posture Management platform (OWASP). 155 scanner rules across storage, network, identity, AKS, Key Vault, and post-quantum cryptography, mapped to CIS, NIST CSF, ISO 27001, and SOC 2. As the lead maintainer of the scanner engine and AI layer, reviews and merges contributor PRs, owns the DevSecOps CI/CD pipeline, and leads the CSPM AI integration.",
    stats: ["Lead maintainer", "155 scanner rules", "DevSecOps CI/CD", "RAG AI agent"],
    tags: ["Python", "Azure", "CSPM", "OWASP", "CIS", "NIST", "ISO 27001"],
    github: "https://github.com/OWASP/openshield",
    live: "https://openshield-gules.vercel.app",
    highlight: true,
  },
  {
    name: "DUSK",
    org: "ShieldTech-Ltd",
    role: "Founder & Lead Engineer",
    description:
      "Vendor-neutral runtime behavioural gate for autonomous AI agents. DUSK judges each proposed agent action against a per-agent behavioural baseline, catching prompt injection, agent impersonation, and scope creep even when the agent's credentials are valid. Runs in watch or fail-closed enforce mode, issues signed action permits with replay protection and redacted audit records, and maps detections to MITRE ATT&CK and ATLAS. Ships with a control-plane service, CLI, and MCP server.",
    stats: ["Apache-2.0", "MITRE ATT&CK + ATLAS", "Superlinked SIE example", "Cloudflare Worker gateway"],
    tags: ["Python", "AI Security", "Runtime Security", "MITRE ATT&CK", "Cloudflare Workers", "Superlinked"],
    github: "https://github.com/ShieldTech-Ltd/DUSK",
    doi: "https://doi.org/10.5281/zenodo.24357334",
    highlight: true,
  },
  {
    name: "RetailShield",
    org: "TFT444",
    role: "Founder",
    description:
      "Microsoft Sentinel detection and response content pack for UK retail. 19 KQL detection rules covering phishing, POS fraud, ransomware, credential stuffing, and data exfiltration. 8 automated SOAR playbooks. Deployed to a live workspace with a published DOI.",
    stats: ["19 KQL rules", "8 SOAR playbooks", "22.5 min MTTD", "DOI published"],
    tags: ["Microsoft Sentinel", "KQL", "SOAR", "Detection Engineering", "Azure Logic Apps"],
    github: "https://github.com/TFT444/RetailShield",
    doi: "https://doi.org/10.5281/zenodo.20608262",
    highlight: true,
  },
];

export const labProjects = [
  {
    name: "Active Directory Attack & Detection Lab",
    description:
      "Executed 5 real adversary techniques (password spraying, Kerberoasting, NTDS hash dump, SMB lateral movement, pass-the-hash) in an isolated lab, then built the detection to catch every one. 4,354+ events captured via Sysmon into Splunk.",
    stats: ["5 ATT&CK techniques", "4,354+ events", "Splunk SIEM", "Kali Linux"],
    tags: ["Active Directory", "Splunk", "MITRE ATT&CK", "Kerberoasting", "Impacket"],
    github: "https://github.com/TFT444/Active-Directory-Attack-Detection-Lab",
  },
  {
    name: "SOC Simulation: Phishing Threat Detection",
    description:
      "Triaged 36 live Microsoft Sentinel alerts end to end across phishing, credential abuse, and lateral movement scenarios. Achieved 87% true-positive and 96% false-positive identification.",
    stats: ["36 alerts triaged", "87% true-positive rate", "96% false-positive rate"],
    tags: ["Microsoft Sentinel", "KQL", "Incident Response", "TryHackMe"],
    github: "https://github.com/TFT444/SOC-Simulation-Phishing-Threat-Detection-TryHackMe-Microsoft-Sentinel-",
  },
  {
    name: "Sentinel SOAR Automation",
    description:
      "Automated SOAR enrichment pipeline triggered by Microsoft Sentinel detections. Automates triage, enrichment, and containment workflows.",
    tags: ["Microsoft Sentinel", "SOAR", "Azure Logic Apps", "Automation"],
    github: "https://github.com/TFT444/sentinel-soar-automation",
  },
  {
    name: "Azure Sentinel Threat Intel Detection",
    description:
      "Built a Microsoft Sentinel SIEM lab to detect suspicious Azure Storage activity using KQL, Threat Intelligence indicators, and MITRE ATT&CK mapping with automated incident response.",
    tags: ["Microsoft Sentinel", "KQL", "Threat Intelligence", "MITRE ATT&CK"],
    github: "https://github.com/TFT444/azure-sentinel-threat-intel-detection",
  },
  {
    name: "Azure Sentinel SIEM Lab",
    description:
      "End-to-end threat detection and response lab using Microsoft Sentinel as the primary SIEM. Covers log ingestion, alert rules, and incident investigation.",
    tags: ["Microsoft Sentinel", "SIEM", "Azure", "Detection Engineering"],
    github: "https://github.com/TFT444/azure-sentinel-siem-lab",
  },
  {
    name: "AWS SIEM Lab: Cloud Threat Detection",
    description:
      "Hands-on AWS SIEM project detecting suspicious EC2 activity and security misconfigurations using CloudTrail and CloudWatch Logs Insights.",
    tags: ["AWS", "CloudTrail", "CloudWatch", "SIEM", "EC2"],
    github: "https://github.com/TFT444/AWS-SIEM-Lab-Cloud-Threat-Detection-Monitoring",
  },
  {
    name: "AWS Cloud SOC Lab",
    description:
      "Detection of suspicious activity using AWS CloudTrail. Simulates real SOC workflows for cloud-native threat hunting.",
    tags: ["AWS", "CloudTrail", "SOC", "Threat Hunting"],
    github: "https://github.com/TFT444/aws-cloud-soc-lab",
  },
  {
    name: "Lumma Stealer Traffic Analysis",
    description:
      "Real-world SOC investigation using Wireshark to analyse malicious network traffic associated with Lumma Stealer malware. Full PCAP analysis and IOC extraction.",
    tags: ["Wireshark", "PCAP", "Malware Analysis", "SOC", "Network Forensics"],
    github: "https://github.com/TFT444/lumma-stealer-traffic-analysis",
  },
  {
    name: "Malware Traffic Analysis: NetSupport RAT",
    description:
      "SOC investigation of malware traffic using Wireshark covering the NetSupport RAT scenario. Covers C2 traffic identification and network-based detection.",
    tags: ["Wireshark", "PCAP", "RAT", "C2 Detection", "SOC"],
    github: "https://github.com/TFT444/malware-traffic-analysis-wireshark",
  },
  {
    name: "TLS/SSL Traffic Analysis",
    description:
      "SSL/TLS traffic analysis using Wireshark. Covers TLS handshake analysis including Client Hello, Server Hello, Certificate, Key Exchange, and Change Cipher Spec with real packet inspection.",
    tags: ["Wireshark", "TLS", "SSL", "Network Security", "PCAP"],
    github: "https://github.com/TFT444/tls-wireshark-analysis",
  },
  {
    name: "WebStrike PCAP Attack Investigation",
    description:
      "Blue Team investigation using PCAP analysis in Wireshark. Covers web-based attack traffic identification and forensic analysis.",
    tags: ["Wireshark", "PCAP", "Blue Team", "Web Security", "Forensics"],
    github: "https://github.com/TFT444/webstrike-pcap-Attack-Investigation",
  },
];

export const certifications = [
  {
    name: "Microsoft Certified: Cloud and AI Security Engineer Associate",
    issuer: "Microsoft",
    year: "2026",
    file: "/certificates/SC-500-Cloud-AI-Security-Certificate.pdf",
    verify: "https://learn.microsoft.com/api/credentials/share/en-us/TanvirFarhad-1699/A4481905249FFA0F?sharingId=7B415E84417ECE1F",
    featured: true,
    badge: "Associate",
  },
  {
    name: "Anthropic Academy: Building with the Claude API",
    issuer: "Anthropic",
    year: "2026",
    verify: "https://www.linkedin.com/in/tanvir-farhad-466940307/details/certifications/",
    featured: true,
    badge: "Badge earned",
  },
  {
    name: "Anthropic Academy: Introduction to Model Context Protocol",
    issuer: "Anthropic",
    year: "2026",
    verify: "https://www.linkedin.com/in/tanvir-farhad-466940307/details/certifications/",
    featured: true,
    badge: "Badge earned",
  },
  {
    name: "Anthropic Academy: Claude Code in Action",
    issuer: "Anthropic",
    year: "2026",
    verify: "https://www.linkedin.com/in/tanvir-farhad-466940307/details/certifications/",
    featured: true,
    badge: "Badge earned",
  },
  {
    name: "Anthropic Academy: Introduction to Agent Skills",
    issuer: "Anthropic",
    year: "2026",
    featured: true,
    badge: "Completed",
  },
  {
    name: "AI-Driven Cybersecurity Analyst",
    issuer: "LinkedIn Learning",
    year: "2026",
  },
  {
    name: "Cybersecurity with Cloud Computing",
    issuer: "LinkedIn Learning",
    year: "2026",
  },
  {
    name: "Cyber Defence Infrastructure & Mitigating Cyber Risks",
    issuer: "LinkedIn Learning",
    year: "2026",
  },
  {
    name: "Cisco Networking Foundations: Switching & Routing",
    issuer: "LinkedIn Learning",
    year: "2026",
  },
  {
    name: "AI Security",
    issuer: "TryHackMe",
    year: "2026",
    file: "/certificates/AI-Security-Certificate.pdf",
    featured: true,
    badge: "Certificate",
  },
];

export const skills = {
  "Cloud Security": ["Microsoft Azure", "Azure CSPM", "Entra ID", "Key Vault", "AKS", "AWS IAM/EC2"],
  "Detection & SIEM": ["Microsoft Sentinel", "KQL", "Splunk", "SPL", "SOAR", "Azure Logic Apps", "MITRE ATT&CK"],
  "Security Engineering": ["Python", "REST APIs", "Azure SDK", "Cloudflare Workers", "Superlinked SIE", "MCP", "HMAC-SHA256", "Rate Limiting"],
  "Offensive Security": ["Active Directory Attacks", "Kerberoasting", "Pass-the-Hash", "Kali Linux", "Impacket", "Wireshark"],
  "SAST & Vulnerability": ["CodeQL", "Semgrep", "Bandit", "pip-audit", "Trivy", "Gitleaks"],
  "Frameworks": ["CIS Benchmarks", "NIST CSF", "ISO 27001", "SOC 2", "OWASP", "MITRE ATT&CK"],
};

export const publications = [
  {
    title: "DUSK: Evidence-Aware Authorization and Contract-Bound Execution for AI Agent Actions",
    author: "Farhad, T.",
    year: "2026",
    publisher: "Zenodo",
    doi: "https://doi.org/10.5281/zenodo.24357334",
  },
  {
    title: "RetailShield: A Sentinel-Native Detection and Response Content Pack for UK Retail",
    author: "Farhad, T.",
    year: "2026",
    publisher: "Zenodo",
    doi: "https://doi.org/10.5281/zenodo.20608262",
  },
];

export const experience = [
  {
    company: "OWASP OpenShield",
    role: "Lead Maintainer · Scanner Rules & AI",
    period: "May 2026 - Present",
    logo: "/openshield-logo.png",
    initials: "OS",
    points: [
      "Lead maintainer of the scanner engine and AI layer, since the project's first week.",
      "Built 155 Azure CSPM rules mapped to CIS, NIST CSF, ISO 27001, SOC 2.",
      "RAG AI agent over MCP with prompt-injection and output guardrails (LLM01 / LLM05).",
      "DevSecOps CI/CD: Bandit, Semgrep, CodeQL, Gitleaks, pip-audit, Syft SBOM, Trivy.",
      "Vulnerability management: triaged and patched 40+ dependency CVEs (Dependabot).",
      "Security triage and response: investigate reported issues and drive fixes to resolution.",
      "Code review: review contributor PRs, request changes, merge approved work to dev and main.",
      "Bug fixes: resolved engine defects, CI blockers, and failing test suites.",
      "Roadmap and planning: shaped the CSPM AI direction and auto-remediation next steps.",
    ],
  },
  {
    company: "DUSK (ShieldTech)",
    role: "Founder & Lead Engineer",
    period: "Jun 2026 - Present",
    initials: "DU",
    points: [
      "Runtime behavioural gate for AI agents: per-agent baselines, signed permits, fail-closed enforce.",
      "Detections mapped to MITRE ATT&CK and ATLAS.",
      "Co-built the Superlinked SIE agent-action-monitor example.",
      "Cloudflare Worker edge gateway, the basis of a Cloudflare proposal.",
      "Control-plane service (Postgres, JWKS, audit), CLI, MCP; preparing OWASP Incubator submission.",
    ],
  },
  {
    company: "Nike London",
    role: "Retail Operations Associate",
    period: "Oct 2024 - Present",
    initials: "NK",
    points: [
      "Retail operations: deliveries, inventory, accurate records.",
      "On-shift tech support: RFID scanners, printers, PCs, Wi-Fi.",
    ],
  },
];
