# QA notes

## Verified in this session

- `npm run lint` passed.
- `npm run typecheck` passed.
- `npm test` passed (4 files, 12 tests).
- `npm run build` passed locally.
- `npm audit --omit=dev` run: 2 vulnerabilities reported in Next.js/postcss dependency chain; fix requires breaking major upgrade, not forced.
- Vercel production deployment READY and aliased to https://pelagic-living-abyss.vercel.app.
- Production URL returned HTTP 200.

## Not fully verified

- Pixel-perfect visual judgment (image inspection unavailable in this model session).
- Numeric FPS benchmark.
- Physical mobile device testing.
- GitHub social preview upload confirmation in repo settings (file prepared at docs/screenshots/social-preview.png).
