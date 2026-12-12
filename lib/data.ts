export const profile = {
  name: "Tanvir Farhad",
  handle: "TANVIR_FARHAD",
  title: "Cloud & AI Security Engineer",
  tagline:
    "I build open-source security tooling: cloud posture management, detection engineering, and runtime guardrails for autonomous AI agents.",
  location: "London, UK",
  email: "tanvirfarhad007@gmail.com",
  github: "https://github.com/TFT444",
  linkedin: "https://linkedin.com/in/tanvir-farhad-466940307",
  cv: "/Tanvir-Farhad-CV.pdf",
  bio: "Final-year BSc Computing Systems student at Ulster University London and a maintainer of OWASP OpenShield, an open-source Azure cloud security posture platform, where I am the lead maintainer of the scanner engine and AI layer. I ship security tooling across cloud posture management, detection engineering, and AI agent safety, and I founded RetailShield and DUSK.",
};

// Honest, verifiable hero metrics (value animates from 0)
export const heroStats = [
  { prefix: "", value: 155, suffix: "", label: "Azure scanner rules (OpenShield lead maintainer)" },
  { prefix: "", value: 14, suffix: "+", label: "Security projects shipped" },
  { prefix: "", value: 51, suffix: "", label: "CSPM scanner rules shipped" },
];

// "What I Do" capability rows
export const capabilities = [
  {
    title: "CLOUD SECURITY POSTURE (CSPM)",
    points: [
      "Developed 51 of OpenShield's 155 Azure scanner rules across storage, network, identity, AKS, and Key Vault.",
      "Mapped findings to CIS, NIST CSF, ISO 27001, and SOC 2.",
      "Lead maintainer of the scanner engine and AI layer on the OWASP-listed project, since the project's first week.",
    ],
    chips: ["Azure", "Python", "CSPM", "CIS", "NIST", "ISO 27001"],
  },
  {
    title: "DETECTION ENGINEERING & SIEM",
    points: [
      "Built RetailShield: 19 KQL detection rules and 8 SOAR playbooks for UK retail, 22.5 min MTTD.",
      "Shipped 11+ SOC and SIEM labs across Microsoft Sentinel, Splunk, and AWS.",
      "Mapped detections to MITRE ATT&CK with automated incident response.",
    ],
    chips: ["Microsoft Sentinel", "KQL", "Splunk", "SOAR", "MITRE ATT&CK"],
  },
  {
    title: "AI / LLM SECURITY",
    points: [
      "Founder of DUSK: runtime behavioural detection and policy gating for autonomous AI agent actions.",
      "Detects network sweeps mapped to MITRE ATT&CK T1046, with full CI security gating.",
      "Building guardrails and MCP tooling security for agentic systems.",
    ],
    chips: ["AI Security", "MITRE ATT&CK", "Runtime Security", "Python"],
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
      "Vendor-neutral runtime behavioural detection and policy gating for autonomous AI agent actions. Detects network sweeps mapped to MITRE ATT&CK T1046. Full CI security gating on every commit.",
    stats: ["Apache-2.0", "MITRE ATT&CK T1046", "Full CI gating", "Open-source"],
    tags: ["Python", "AI Security", "MITRE ATT&CK", "Runtime Security", "Open-source"],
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
    name: "SC-500: Cloud and AI Security",
    issuer: "Microsoft",
    year: "2026",
    file: "/certificates/SC-500-Cloud-AI-Security-Certificate.pdf",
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
    issuer: "Certificate",
    year: "2026",
    file: "/certificates/AI-Security-Certificate.pdf",
  },
];

export const skills = {
  "Cloud Security": ["Microsoft Azure", "Azure CSPM", "Entra ID", "Key Vault", "AKS", "AWS IAM/EC2"],
  "Detection & SIEM": ["Microsoft Sentinel", "KQL", "Splunk", "SPL", "SOAR", "Azure Logic Apps", "MITRE ATT&CK"],
  "Security Engineering": ["Python", "REST APIs", "Azure SDK", "HMAC-SHA256", "Rate Limiting", "Input Validation"],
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
      "Lead maintainer of the scanner engine and AI layer, contributing since the project's first week, reviewing and merging contributor PRs and maintaining engineering and compliance documentation.",
      "Lead maintainer of the Azure CSPM scanner rules (155 checks across identity, networking, AKS, storage, Key Vault, governance, and post-quantum cryptography), mapped to CIS, NIST CSF, ISO 27001, and SOC 2 with documented remediation.",
      "Built the DevSecOps CI/CD pipeline: 13 gated jobs covering SAST (Bandit, Semgrep, CodeQL), secret scanning (Gitleaks), SCA (pip-audit, dependency-review), SBOM generation (Syft), and container scanning (Trivy), with DCO and branch-protection enforcement.",
      "Designed and built the CSPM AI integration: a RAG-backed agent exposing scoped CSPM tools over MCP, with tenant scoping, role-based tool checks, prompt-injection guardrails (OWASP LLM01), output validation (LLM05), and a pluggable multi-provider model backend.",
    ],
  },
  {
    company: "DUSK (ShieldTech)",
    role: "Founder & Lead Developer",
    period: "2026 - Present",
    initials: "DU",
    points: [
      "Develop a Python runtime policy gate for AI agent actions with signed action permits, replay protection, fail-closed decisions, and redacted audit records.",
      "Build automated tests and CLI tooling.",
    ],
  },
  {
    company: "Nike London",
    role: "Retail Operations Associate",
    period: "Oct 2024 - Present",
    initials: "NK",
    points: [
      "Support customers and colleagues, verify deliveries and inventory, and maintain accurate operational records.",
      "Troubleshoot RFID scanners, printers, PCs, and Wi-Fi issues during shifts.",
    ],
  },
];
