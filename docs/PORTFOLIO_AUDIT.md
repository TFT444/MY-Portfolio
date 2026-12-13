# Portfolio Audit

Audit of the Tanvir Farhad cybersecurity portfolio, performed before and during the professional upgrade.

- Repository: `TFT444/MY-Portfolio`
- Live site: https://tanvirfarhad.vercel.app/
- Audit branch: `feat/professional-upgrade`
- Date: 2026-12-13

## 1. Stack and architecture

| Item | Finding |
| --- | --- |
| Framework | Next.js 16.4.1 (App Router, Turbopack) |
| UI | React 19.3, TypeScript 5, Tailwind CSS v4 |
| Animation | Framer Motion 14 |
| Icons | @tabler/icons-react |
| Config | `next.config.ts` with `cacheComponents` and `partialPrefetching` enabled |
| Routing | Single route `/` composing section components |
| Data source | `lib/data.ts` is a single source of truth (profile, heroStats, capabilities, projects, labs, certifications, skills, publications, experience) |
| Hosting | Vercel, GitHub-connected auto-deploy on `main` |

Design language note: the live site is a brutalist dark-mono theme with an orange accent (`--accent: #ff3d00`), not the green `#22c55e` bento grid described in the upgrade brief. The real visual identity is preserved; the green/bento wording in the brief was treated as a generic template assumption and ignored.

## 2. Findings

Severity: High (blocks recruiter or machine assessment), Medium (weakens it), Low (polish).

| # | Severity | Area | Finding | Resolution | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | High | SSR / machine-readability | `Counter` initialised display to `0`, so server HTML and no-JS crawlers saw `0` for every stat (155, 51, 14+) | Initialise to the real value; animate as progressive enhancement; respect reduced motion | Fixed |
| 2 | High | SEO | No `sitemap.xml` | Added `app/sitemap.ts` | Fixed |
| 3 | High | SEO | No `robots.txt` | Added `app/robots.ts` with sitemap reference | Fixed |
| 4 | High | Machine-readability | No structured data (JSON-LD) | Added Person + ProfilePage + CreativeWork graph in `app/layout.tsx` | Fixed |
| 5 | High | App security | No security response headers | Added CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy in `next.config.ts` | Fixed |
| 6 | Medium | Content architecture | Single page only: no case-study, resume, or evidence routes | Planned: `/resume`, `/projects/{openshield,dusk,retailshield}`, `/evidence` | Planned |
| 7 | Medium | Positioning | Stat label "155 Azure scanner rules (OpenShield lead maintainer)" can read as a personal count; 51 is the individually authored figure | Clarify labels and link stats to evidence | Planned |
| 8 | Medium | Certifications | SC-500 displayed as "SC-500: Cloud and AI Security"; exact official credential title not yet verified against Microsoft credential record | Verify official title and verification URL | See EVIDENCE_GAPS |
| 9 | Low | External links | All `target="_blank"` links already carry `rel="noopener noreferrer"` | None needed | Pass |
| 10 | Low | Metadata | Homepage metadata now has `metadataBase`, canonical, Open Graph, Twitter card | Extend per-page as routes are added | In progress |
| 11 | Low | Social image | No Open Graph preview image | Add an OG image | Planned |

## 3. Fixed in this pass (foundation layer)

- `components/Counter.tsx`: real values in server HTML, reduced-motion support, no hydration mismatch. Verified: prerendered `/` HTML contains `<span>155...`.
- `app/sitemap.ts`, `app/robots.ts`: build output confirms `/sitemap.xml` and `/robots.txt` routes.
- `app/layout.tsx`: JSON-LD graph (Person, ProfilePage, publications as CreativeWork) with verified data only.
- `next.config.ts`: security headers. CSP uses `'unsafe-inline'` for script and style because Next.js and Framer Motion require it; nonce-based strict CSP is future hardening (see `docs/SECURITY.md`).

Build result: `next build` compiles cleanly, TypeScript passes, 6 static routes generated.

## 4. Planned next phases

1. Content architecture: `/resume` (semantic, print-friendly, no-JS readable), case studies for OpenShield, DUSK, RetailShield, and an `/evidence` centre.
2. Positioning: homepage supporting line (OWASP OpenShield Lead Maintainer, Microsoft Certified, DevSecOps), availability framing, stat-to-evidence links.
3. Skills matrix presentation and experience timeline classification (open-source, independent, commercial, education).
4. Remaining docs: `IMPLEMENTATION_REPORT.md`, `SECURITY.md`, `SEO_AND_AI_READABILITY.md`, `HIRING_MANAGER_ASSESSMENT.md`, `EVIDENCE_GAPS.md`.
5. Testing: build, lint, Playwright desktop and mobile, no-JS crawl simulation, header checks.

Nothing is deployed. All work is on `feat/professional-upgrade` pending review and approval to merge or deploy.
