# Security Architecture

How this portfolio is treated as a real security engineering project. This document describes the controls in place and their honest limits. It does not claim the site is vulnerability-free.

## Response headers

Set in `next.config.ts` for every route and verified at runtime with `curl -I`.

| Header | Value | Purpose |
| --- | --- | --- |
| Content-Security-Policy | see below | Restrict resource origins, block framing and object embedding |
| Strict-Transport-Security | max-age=63072000; includeSubDomains; preload | Force HTTPS |
| X-Content-Type-Options | nosniff | Stop MIME sniffing |
| X-Frame-Options | DENY | Clickjacking protection |
| Referrer-Policy | strict-origin-when-cross-origin | Limit referrer leakage |
| Permissions-Policy | camera=(), microphone=(), geolocation=(), browsing-topics=() | Deny unneeded browser features |

### Content-Security-Policy

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
font-src 'self';
connect-src 'self';
object-src 'none';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
upgrade-insecure-requests
```

`'unsafe-inline'` is allowed for scripts and styles because Next.js injects inline bootstrap scripts and Framer Motion and Tailwind apply inline styles. This is a deliberate, documented trade-off. A nonce-based strict CSP (removing `'unsafe-inline'`) requires Next.js middleware to generate a per-request nonce and is tracked as future hardening.

## Application surface

- Static, server-rendered content. No user-authored input is stored or executed.
- No API routes, no database, no third-party analytics scripts.
- The only dynamic use of `dangerouslySetInnerHTML` injects JSON-LD built from `JSON.stringify` of first-party constants (`profile`, `publications`, case-study data). No untrusted input flows into it.
- All external links use `target="_blank"` with `rel="noopener noreferrer"`.
- The displayed email is a public professional address, not a private account.
- Fonts are self-hosted via `next/font` (no external font origin).

## Dependencies

- Minimal dependency set: Next, React, Framer Motion, Tabler icons.
- Dependency and secret scanning should run in CI for this repository as it does for OpenShield (future: add a GitHub Actions workflow mirroring the OpenShield DevSecOps pipeline).

## Known limitations

- CSP uses `'unsafe-inline'`; a nonce-based policy would be stronger.
- No automated security CI workflow exists in this repository yet.
- This document reflects the state on the `feat/professional-upgrade` branch at the time of writing.

## Future hardening

1. Nonce-based strict CSP via middleware.
2. GitHub Actions security workflow (SAST, SCA, secret scanning) with real status badges once it has run.
3. Subresource integrity if any third-party asset is ever added.
