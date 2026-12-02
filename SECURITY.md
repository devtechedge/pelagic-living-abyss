# Security

## Threat model

PELAGIC: The Living Abyss is a static, client-side 3D web experience deployed on Vercel. It has no authentication, no user accounts, no server-side database, and no secret-backed runtime APIs. The main risks are dependency vulnerabilities, XSS through unsafe rendering, and deployment misconfiguration.

## Current controls

- No auth/JWT/session system is implemented or claimed.
- No secrets are required for runtime operation.
- No external runtime API calls are required for core functionality.
- TypeScript strict mode and CI checks (lint, typecheck, test, build) run on pushes.
- Dependabot is configured for weekly npm and GitHub Actions updates (patch/minor grouped, majors ignored).

## Dependency audit

- `npm audit --omit=dev` was run on 2 Dec 2026 and reported 2 vulnerabilities in the Next.js dependency chain (postcss). The suggested fix requires a breaking Next.js major upgrade; no forced upgrade was applied in this pass. Monitor Dependabot/security advisories and upgrade on a tested release.

## Reporting

If you find a security issue, please open a private GitHub security advisory for this repository or contact the owner through GitHub.
