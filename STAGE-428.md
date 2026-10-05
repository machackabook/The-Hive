# Stage 428 — major stays `10 + idx * 2` and does not scale with gravityPull (2026-10-05 16:07 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- radii line remains `let major = 10 + (this.idx * 2);`
- major does not take `gravityPull`
- `gravityPull` still scales the theta step and is written to `uGravity`

## Enhancement this hop
- idx 0 / 4 keep major 10 / 18 at gravityPull 0, 1, and 2
- checker: `noteSessionMajorUnscaled`, compiled by `compileSessionStage428` on gaia-visualizer
- paste not rewritten. No secrets.

Next: 429 infinity y stays shared with torus y, 430 session lerp still allocates a fresh `THREE.Vector3`.
Numeral `137451921129154428`.
