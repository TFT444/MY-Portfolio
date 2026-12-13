# SEO and AI Readability

How this portfolio is made accurately machine-readable for search engines, AI candidate-matching systems, and recruitment crawlers. The objective is accurate representation, not manipulation. There is no hidden text, keyword stuffing, or cloaking.

## Server-rendered content

Every important fact is in the initial server-rendered HTML, verified with a non-JavaScript read of the production build output:

- Full name, professional title, supporting identity, and summary.
- Achievement figures render their real values in HTML. The animated counters were fixed so they no longer emit `0` before JavaScript runs (see `components/Counter.tsx`). Confirmed: prerendered `/` contains `<span>155...`, `<span>51...`.
- Experience, skills, education, certifications (including the official Microsoft credential title), projects, and case studies are all present without JavaScript.
- The `/resume` page is fully readable with JavaScript disabled and is print-friendly.

## Structured data (JSON-LD)

- `Person` and `ProfilePage` graph on the homepage (`app/layout.tsx`), including `jobTitle`, `address`, `sameAs` (GitHub, LinkedIn), `alumniOf`, `knowsAbout` (security domains), and `hasCredential` (Microsoft Certified: Cloud and AI Security Engineer Associate, with the verification URL).
- Each case study emits `SoftwareSourceCode` and `BreadcrumbList`.
- Publications are modelled as `CreativeWork` (not `ScholarlyArticle`, since they are self-archived and not peer-reviewed).
- Structured data matches visible content.

## Technical SEO

- Per-page metadata: unique titles, descriptions, canonical URLs, Open Graph, and Twitter cards on the homepage, resume, evidence, and each case study.
- `metadataBase` set to the production domain `https://tanvirfarhad.vercel.app`.
- `app/sitemap.ts` lists the homepage, resume, evidence, and all case-study routes.
- `app/robots.ts` allows crawling and points to the sitemap.
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `h1`-`h3`, `time`, `dl`, `ul`.
- Descriptive, human-readable routes: `/projects/openshield`, `/projects/dusk`, `/projects/retailshield`, `/resume`, `/evidence`.
- Internal linking: project cards link to case studies; nav links to resume and evidence; case studies and resume link back to the homepage.

## Accessibility (supports machine and human readability)

- Reduced-motion support on the animated counters.
- All interactive elements are native links; icon-only links carry `aria-label`.
- Logical heading hierarchy per page.

## Honest notes

- An `llms.txt` file was not added. It is an experimental convention, not a recognised ATS requirement, and would not guarantee AI indexing.
- No claim is made about testing against specific commercial ATS platforms. The machine-readability check performed here is a non-JavaScript read of the production HTML.
