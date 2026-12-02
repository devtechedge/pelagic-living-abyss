# PELAGIC: The Living Abyss - Build Brief

## Mission

Build a complete, original, production-quality interactive 3D web experience named PELAGIC: The Living Abyss. The central deliverable is a breathtaking, explorable underwater world that runs in the browser and responds meaningfully to visitors.

## Quality bar

Use AA-3D as a quality reference, not something to copy. Prioritize: a coherent world, strong first impression, real exploration, reliable rendering, and early visual iteration. Inspect browser screenshots as soon as a minimal scene exists, test before polishing, revise visible defects. Never claim an official AA-3D score or independent benchmark result.

## Creative concept

An expedition into an immense, scientifically plausible abyssal trench several kilometres beneath the ocean surface. Visitors pilot an advanced research submersible through a living ecosystem surrounding a hydrothermal rift. Communicate scale, mystery, isolation and biological wonder. Visual language: premium nature-documentary cinematography blended with restrained speculative science fiction. Not a cartoon aquarium, low-poly toy scene or neon cyberpunk game.

Composition: illuminated research station and submersible in foreground; descending trench and volcanic vent field in middle distance; enormous geological formations and marine-life silhouettes in far distance. Depth through atmospheric perspective, layered silhouettes, light shafts, suspended particles, controlled fog and graded illumination. Palette: blue-black foundation, cyan and teal bioluminescence, warm amber work lights, occasional restrained violet organisms. Readable contrast and visual hierarchy.

## World construction

Substantial 3D environment: irregular seabed, fractured trench wall, rock shelves, crevices, sediment ridges, basalt columns, mineral deposits, scattered debris. Prominent hydrothermal vent with animated plumes and particles. Procedural geometry, instancing, well-designed shaders, deterministic seeded variation. No repeated shapes, intersecting surfaces, floating props or primitive-looking silhouettes.

Recognisable research station with connected modules, supports, windows, docking arms, antennae, exterior lamps, warning markings and landing platform. Detailed submersible with coherent hull, viewport, lights, thrusters, stabilisers, manipulators and mechanical details. Smaller remotely operated drone for scale.

Distinct organisms at multiple scales: bioluminescent jellyfish, drifting siphonophore-like forms, translucent shrimp, schooling fish, anemones, tube worms around vent, sponges, branching coral and one monumental distant creature silhouette. Varied silhouettes, motion speeds and behaviours. Animate fins, tentacles, pulsing light, drifting, schooling or slow swimming where practical. Clearly distinguish fictional species from real discoveries in field-guide copy.

Environmental motion: vent plumes, bubbles, particles, gently swaying vegetation, subtle currents, moving spotlights and distant bioluminescent pulses.

## Interaction design

Exploration primary: orbit and first-person/submersible navigation modes, pointer drag, scroll zoom, keyboard movement, touch support, sensible movement limits, one-click reset. Smooth camera transitions between four curated viewpoints: expedition overview, station exterior, hydrothermal vent, close biological encounter. Miniature depth/location indicator.

Selectable 3D objects (station, submersible, vent, organisms, geological features) focus camera and open concise contextual information. Field-guide panel: name, depth, habitat, description, interesting fact. Scientific claims credible; speculative organisms labelled.

Controls with immediate, testable effect: camera mode and reset; field-guide visibility; organism density; bioluminescence intensity; water visibility or particle density; light-ray intensity; expedition-lighting preset; depth-layer overlay; sonar pulse; seeded world regeneration. Sonar pulse expands visibly and briefly reveals nearby silhouettes. Depth overlay shows useful depth bands. Regeneration visibly varies selected rock formations, organism placements, particles and lighting while preserving layout and performance. Display active seed and let visitors copy it.

Short guided expedition with three discoverable objectives, progress feedback and completion state. Do not obscure viewport with oversized panels.

## Visual interface

3D viewport is hero. Refined expedition-console interface: restrained typography, compact labels, fine rules, translucent dark surfaces, clear hierarchy, precise spacing. Small identity mark, expedition status, depth readout, discreet objective tracker and contextual panels. Custom icons or one consistent icon library.

Cinematic but usable initial load: brief loading state with genuine scene-readiness feedback, then reveal fully rendered world. Optional "Begin descent" action. Dismissible onboarding hints and screenshot-worthy default camera framing.

## Technical implementation

Stable stack: TypeScript, React, currently supported Next.js, Three.js through React Three Fiber and Drei. Separate scene systems, procedural generators, interactions, UI, data and styles. Seeded random utility and central configuration. Essential geometry, shaders, textures and code self-contained or locally bundled. No runtime third-party APIs, remote model inference, external asset CDNs, secret keys or fragile services. Prefer procedural construction.

Support desktop, tablet and mobile. Respect reduced-motion preference and provide fallback messaging when WebGL is unavailable. Pixel-ratio caps, instancing, frustum culling, level-of-detail where appropriate, bounded particle counts and efficient animation loops. Target smooth interaction on modern laptops and usable performance on phones.

## Verification and release

Work in milestones, inspect in real browser early, capture screenshots, test controls and responsive layouts, check console/hydration/WebGL warnings, verify fresh production build. Concise documentation, strong README with real screenshots and live URL. New public GitHub repo under devtechedge (`pelagic-living-abyss`), clean meaningful commits, push completed source. Deploy to Vercel (already connected), verify production URL with hard refresh and mobile viewport. Report accurately what was verified.

## Definition of done

Polished, original 3D expedition with distinctive composition, populated believable world, fluid animation, meaningful controls, contextual discovery, responsive presentation, reliable rendering, readable code and documentation. Opening view impresses within seconds; exploration rewards a full minute or more.
