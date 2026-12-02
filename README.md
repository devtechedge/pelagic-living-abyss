# PELAGIC: The Living Abyss

[![Live Demo](https://img.shields.io/badge/Live%20Demo-pelagic--living--abyss.vercel.app-0f766e?style=for-the-badge)](https://pelagic-living-abyss.vercel.app)
[![CI](https://github.com/devtechedge/pelagic-living-abyss/actions/workflows/ci.yml/badge.svg)](https://github.com/devtechedge/pelagic-living-abyss/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1f2937.svg)](LICENSE)

An interactive 3D deep-sea expedition built with Next.js, React Three Fiber, and Three.js. Pilot a research submersible through a living abyssal trench, inspect hydrothermal vents, and log bioluminescent life in a cinematic browser experience.

![PELAGIC overview](docs/screenshots/overview.jpeg)

## Live Demo

- Production: [pelagic-living-abyss.vercel.app](https://pelagic-living-abyss.vercel.app)
- Repository: [github.com/devtechedge/pelagic-living-abyss](https://github.com/devtechedge/pelagic-living-abyss)

> Client-side 3D experience deployed on Vercel. No backend or runtime external APIs. Screenshots were captured from the running app; visual polish was verified through browser/DOM checks in this session, not pixel-level human art direction.

## Highlights

- Procedural abyssal world with seabed, trench wall, rock formations, vent chimney, and seeded variation.
- Research station, crewed submersible, and scout drone with readable mechanical detail.
- Living ecosystem: jellyfish, siphonophore, fish school, vent shrimp, tube worms, anemones, coral, sponges, and a distant leviathan silhouette.
- Interactive field guide with contextual scientific/speculative descriptions.
- Expedition controls: camera presets, orbit/submersible mode, organism density, bioluminescence, visibility, light rays, lighting preset, depth overlay, sonar pulse, seed regeneration, and reset.
- Three discoverable objectives with completion feedback.
- Responsive HUD, WebGL fallback, reduced-motion support, and no runtime external APIs.

## Screenshots

| Station exterior | Hydrothermal vent | Biological encounter |
| --- | --- | --- |
| ![Station exterior](docs/screenshots/station.jpeg) | ![Hydrothermal vent](docs/screenshots/vent.jpeg) | ![Biological encounter](docs/screenshots/encounter.jpeg) |

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| 3D | Three.js, React Three Fiber, Drei |
| State | Zustand |
| Styling | Tailwind CSS v4 + custom CSS |
| Testing | Vitest, Playwright config |
| Deploy | Vercel |

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev        # Start development server
npm run lint       # ESLint
npm run typecheck  # TypeScript checks
npm test           # Vitest unit tests
npm run build      # Production build
npm run start      # Run production server
npm run verify     # lint + typecheck + test + build
```

## Controls

- **Orbit mode:** drag to orbit, scroll to zoom.
- **Submersible mode:** `WASD` move, `Q/E` or `Space/Shift` vertical, arrow keys look.
- **Presets:** Expedition overview, Station exterior, Hydrothermal vent, Biological encounter.
- **Interact:** click 3D objects or field guide entries to focus and inspect.
- **Tools:** sonar pulse, depth overlay, seed copy/regenerate, reset.

## Architecture

```text
src/
  app/                 Next.js app shell, layout, page, styles
  components/
    Experience.tsx     Client entry, WebGL gate, loading/HUD composition
    scene/             R3F canvas and world systems
    ui/                HUD, field guide, controls, loading screen
  lib/
    config.ts          Camera presets, focus targets, world constants
    fieldGuide.ts      Field guide content
    seeded.ts          Deterministic seeded random utilities
    store.ts           Zustand app state
docs/
  screenshots/         Screenshots captured from the running app
```

## Performance notes

- Instanced meshes for fish and shrimp swarms.
- Bounded particle counts for marine snow and bubbles.
- DPR capped at `[1, 1.75]`.
- Procedural geometry/materials generated locally; no runtime asset CDN.
- Sonar and control effects are lightweight scene/UI updates.

## Accessibility and fallback

- WebGL unavailable message when 3D cannot start.
- `prefers-reduced-motion` respected in global CSS.
- Buttons/sliders have visible labels and test ids for key controls.

## Limitations

- This environment cannot visually judge pixels; screenshots were captured from the running app but not manually art-directed by a human eye in this session.
- Submersible mode is a simple keyboard navigation mode, not a full physics flight sim.
- No automated Lighthouse score or numeric FPS benchmark was captured in this session.

## License

MIT. See [LICENSE](LICENSE).
