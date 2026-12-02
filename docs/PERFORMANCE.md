# Performance

## Runtime strategies

- Cap device pixel ratio to `[1, 1.75]`.
- Use instanced meshes for dense swarms (fish, shrimp).
- Keep particle counts bounded and scale with visibility/density controls.
- Prefer simple emissive materials over expensive post-processing.
- Use fog and depth cues to reduce need for distant high-detail geometry.

## Verification

- Production build completed successfully in this session.
- No numeric FPS benchmark was captured in this environment.
