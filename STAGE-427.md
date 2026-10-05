# Stage 427 — lerp alpha stays 0.05 and does not scale with gravityPull (2026-10-05 14:06 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- lerp remains `this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05)`
- alpha is the literal `0.05` and does not take `gravityPull`
- `gravityPull` still scales the theta step and is written to `uGravity`

## Enhancement this hop
- gravityPull 0, 1, and 2 all keep alpha 0.05
- checker: `noteSessionLerpAlphaUnscaled`, compiled by `compileSessionStage427` on gaia-visualizer
- paste not rewritten. No secrets.

Next: 428 major stays `10 + idx * 2`, 429 infinity y stays shared with torus y, 430 session lerp still allocates a fresh `THREE.Vector3`.
Numeral `137451921129154427`.
