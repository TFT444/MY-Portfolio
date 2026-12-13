# Evidence Gaps

Claims or figures on the portfolio that could not be fully verified from available evidence during the upgrade. Listed so they can be verified, sourced, or softened. Nothing here is fabricated to fill a gap.

## Certifications

- **SC-500 exact credential title.** Displayed as "SC-500: Cloud and AI Security" (Microsoft). The official Microsoft credential title and a public verification URL (Credly or Microsoft Learn transcript) have not been confirmed in the repo. Action: add the exact official title and verification link, or label it as an exam pass rather than a certification if that is the accurate status.
- **LinkedIn Learning and TryHackMe items.** Displayed as course or applied-skills credentials. These are training completions, not role-based professional certifications, and should remain visually subordinate to SC-500. No verification URLs are stored.

## Metrics

- **155 vs 51 scanner rules.** 155 is the OpenShield project total; 51 is the figure attributed to individually authored rules in prior analysis. The hero stat label should make this distinction explicit and link to the authoring evidence (commits or PRs).
- **40+ dependency CVEs remediated.** Supported by prior Dependabot PR history on OpenShield. Specific PR links are not yet collected into the portfolio; the evidence centre should list them.
- **RetailShield 22.5 min MTTD, 19 KQL rules, 8 SOAR playbooks.** Repository-level figures. The measurement environment (simulation vs live workspace) and methodology should be stated on the RetailShield case study, not presented as production operational metrics.
- **SOC simulation 87% true-positive / 96% false-positive identification.** From a TryHackMe lab. Should be labelled as a training exercise result, not an operational SOC metric.
- **4,354+ events (AD lab).** Lab-generated via Sysmon into Splunk. Clearly a simulated environment.

## Links and publications

- **DUSK and RetailShield DOIs (Zenodo).** Present and should resolve. These are self-archived Zenodo deposits. They must not be described as peer-reviewed research unless peer review can be evidenced.
- **Per-PR, per-commit evidence links.** The evidence centre needs concrete OpenShield pull request and commit URLs to let hiring managers independently verify contributions. To be collected from the OpenShield repository.

## Experience

- **OpenShield start date (May 2026) and role scope.** Role is "Lead Maintainer, Scanner Rules and AI", scoped to the areas actually owned (there is a separate overall project lead). Dates should be confirmed against first-commit history.
- **Availability and work authorisation.** No work-authorisation or sponsorship claims are made, which is correct. Do not add any without confirmation.

## To verify before deploy

1. Every external link resolves (GitHub repos, DOIs, certificate PDFs).
2. SC-500 official title and verification URL.
3. Stat-to-evidence links on the homepage and case studies.
