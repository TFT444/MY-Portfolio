# Hiring Manager Assessment

An assessment of the portfolio after the upgrade, from the perspective of an experienced cybersecurity hiring manager reviewing for roles requiring roughly one to two years of practical experience (Cloud Security, AI Security, Security Engineering, DevSecOps, Detection, Vulnerability Management, SOC).

Scores are 0-10 and are qualitative judgements, not measured results. They are deliberately not all high. Evidence is cited for each.

| Category | Score | Evidence and reasoning |
| --- | --- | --- |
| First impression | 8 | Clear name, title, OpenShield Lead Maintainer, Microsoft Certified, DevSecOps, and real stats visible in the first screen. Brutalist design reads as engineered, not templated. |
| Professional positioning | 8 | Positioned as a security engineer across cloud, AI, DevSecOps, detection, and vuln management, not pigeonholed as a student. Availability line covers target roles. |
| Technical credibility | 8 | OpenShield lead maintainership, 155-rule library, DevSecOps pipeline, RAG agent, and a Microsoft certification with a verification link. |
| Engineering evidence | 7 | Dedicated `/evidence` centre and case studies link to repositories, PRs (#397, #428), the CI workflow, and DOIs. Weaker point: few per-commit links and no PR review examples yet. |
| Cloud security | 8 | OpenShield CSPM, 155 Azure rules, control-framework mapping, attack-path analysis. Strong and verifiable. |
| AI security | 8 | OpenShield RAG agent with guardrails plus DUSK runtime gate. Genuinely differentiated for a candidate at this level. |
| DevSecOps | 8 | Full CI/CD security toolchain in `ci.yml`, owned end to end. Verifiable. |
| Vulnerability management | 7 | 40+ Dependabot CVEs remediated, SCA in CI. Could add a worked remediation example. |
| Detection engineering | 7 | RetailShield (19 KQL rules, 8 SOAR playbooks) and multiple Sentinel and Splunk labs. RetailShield case study would benefit from sample KQL and the coverage matrix inline. |
| Security operations | 6 | Lab-based SOC experience (phishing triage, AD detection). Clearly labelled as labs, which is honest but is simulated, not operational. |
| Governance and compliance | 7 | CIS, NIST CSF, ISO 27001, SOC 2 mapping through OpenShield rules. |
| Experience clarity | 7 | Experience is categorised (open-source, independent, commercial, education) with dates. No paid security employment, which is stated honestly rather than inflated. |
| Certification visibility | 9 | Microsoft certification featured with a verification link, separated from training courses. |
| Machine readability | 9 | Stats in server HTML, JSON-LD, sitemap, robots, semantic resume page. Verified via no-JS crawl. |
| Accessibility | 7 | Semantic HTML, aria-labels, reduced-motion support. Not yet audited against WCAG 2.2 AA with tooling. |
| Performance | 7 | Static, minimal dependencies, self-hosted fonts. Lighthouse not measured in this pass, so this is provisional. |
| Application security | 8 | Full security header set verified at runtime. CSP uses `'unsafe-inline'` (documented); no security CI yet. |
| Recruiter conversion | 8 | CV, contact, GitHub, LinkedIn, resume page, and case studies are all one or two clicks away. |

## Overall

A strong, credible portfolio for the target role band. The standout strengths are OpenShield maintainership, the AI security work (OpenShield agent and DUSK), the verified Microsoft certification, and genuine machine-readability. These are uncommon at the one-to-two-year level.

## Weaknesses that could still cost a shortlist

1. No paid commercial security employment. Handled honestly, but some screens filter on it.
2. SOC and detection experience is lab-based, not operational. Clearly labelled, which is correct, but it is simulated.
3. DUSK and RetailShield case studies are lighter than OpenShield (no architecture diagram, fewer concrete evidence links).
4. Performance and WCAG not yet measured with tooling; scores above are provisional.
5. A few evidence links are repository or PR level rather than specific commits or review threads.

## Distinctions

- Measured technical results: 155 rules in the repository, CI toolchain in `ci.yml`, 40+ remediated CVEs.
- Qualitative assessments: the scores in this document.
- Unverified or pending: items in `docs/EVIDENCE_GAPS.md`.
- Honestly labelled as simulated: lab metrics (MTTD, true/false-positive rates, event counts).
