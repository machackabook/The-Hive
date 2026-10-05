# Stage 425 — triangular y stays the idx sector (2026-10-05 12:06 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- triangular x and z keep the `theta * 5` ripple on top of the 2π/3 sector snap
- triangular y stays `(idx % 3 - 1) * major * 0.5 + sin(t) * minor` and is not folded into `theta * 5`

## Enhancement this hop
- theta 0, t 0, idx 0, major 10, minor 3 → y = −5
- theta π/5, t π/2, idx 2, major 10, minor 3 → y = 8, not `minor * sin(theta * 5)`
- checker: `noteSessionTriangularIdxSector`, compiled by `compileSessionStage425` on gaia-visualizer
- paste not rewritten. No secrets.

Next: 426 hamiltonian y lift stays independent of hScale, 427 lerp alpha stays 0.05, 428 major stays `10 + idx * 2`.
