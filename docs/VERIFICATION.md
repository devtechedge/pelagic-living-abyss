# Verification

## Automated checks

- `npm audit --omit=dev` (recorded 2 Dec 2026; 2 vulns in Next/postcss chain, breaking major fix not forced)

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`

## Manual checks

- Start dev server and open the app in a browser.
- Confirm loading screen and Begin descent flow.
- Confirm orbit drag, zoom, preset transitions, and reset.
- Confirm field guide selection and objective updates.
- Confirm sonar pulse, depth overlay, seed regeneration, and control sliders.
- Confirm responsive layout at desktop and mobile widths.
- Confirm no console errors in normal interaction.

## Environment limits

- Visual quality was reviewed through captured screenshots and DOM/browser checks in this session.
- No pixel-perfect human art direction pass or numeric FPS benchmark was recorded here.
