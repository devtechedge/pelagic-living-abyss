# Architecture

## Overview

PELAGIC is a client-rendered 3D experience hosted in a Next.js App Router shell. The UI and scene share a small Zustand store.

## Layers

- `src/app`: routing, metadata, global styles, loading/not-found routes.
- `src/components/Experience.tsx`: WebGL gate and top-level composition.
- `src/components/scene`: R3F canvas, camera rig, terrain, structures, organisms, particles, and interaction wiring.
- `src/components/ui`: HUD, controls, field guide, loading screen.
- `src/lib`: seeded randomness, config/constants, field guide content, store.

## Data flow

1. Zustand store holds user controls, selected object, objectives, seed, and camera state.
2. Scene components read store slices and render/update procedurally.
3. UI controls write store actions.
4. Selecting a 3D object or field-guide entry updates selection, focuses camera (orbit mode), and marks objectives.

## Performance choices

- Instancing for repeated swarms.
- Bounded particle counts.
- DPR cap `[1, 1.75]`.
- Procedural geometry and local shaders/materials.
- Minimal post-processing to preserve frame rate.

## Determinism

Seeded utilities derive rock, flora, particle, and organism placement variations. Regeneration updates the seed while preserving the overall expedition layout.
