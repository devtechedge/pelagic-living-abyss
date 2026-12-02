# Deployment

## Vercel

The project is configured for Vercel with Next.js defaults.

1. Link project: `vercel link --yes --scope devtechedge1 --project pelagic-living-abyss`
2. Deploy production: `vercel --prod --yes`
3. Verify the production alias returns HTTP 200 and the canvas loads.

## GitHub

- Repository: `devtechedge/pelagic-living-abyss`
- Main branch deploys through Vercel Git integration when connected.

## Notes

- No secrets or environment variables are required.
- `.env*` and `.vercel` are ignored by git.
