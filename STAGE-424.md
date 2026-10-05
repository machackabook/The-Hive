# Stage 424 — infinity y stays the shared tube (2026-10-05 10:12 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- infinity x and z stay on the lemniscate `(scale * cos(theta)) / denom` and `(scale * sin(theta) * cos(theta)) / denom`
- infinity y stays `minor * sin(phi) * sin(t * 0.5 + idx)` and is not folded into scale or denom

## Enhancement this hop
- theta π/4, phi 0, major 10, minor 3, t 0, idx 0 → y = 0
- lifted sample y equals the shared tube height and does not equal `(scale * sin(phi)) / denom`
- checker: `noteSessionInfinitySharedTube`, compiled by `compileSessionStage424` on gaia-visualizer
- paste not rewritten. No secrets.

Next: 425 triangular y stays the idx sector, 426 hamiltonian y lift stays independent of hScale, 427 lerp alpha stays 0.05.
