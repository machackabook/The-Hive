# Stage 426 — hamiltonian y lift stays independent of hScale (2026-10-05 13:06 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- hamiltonian y is `hScale * sin(theta * 3) + sin(t) * 2`
- the additive lift is `sin(t) * 2` and does not take `hScale`, `idx`, `phi`, or `minor`

## Enhancement this hop
- theta 0, t π/2, major 10 → y = 2 (lift only)
- theta π/6, t π/2, major 10 → y = 12; major 20 → y = 22 with the same lift 2
- checker: `noteSessionHamiltonianLiftIndependent`, compiled by `compileSessionStage426` on gaia-visualizer
- paste not rewritten. No secrets.

Next: 427 lerp alpha stays 0.05, 428 major stays `10 + idx * 2`, 429 infinity y stays shared with torus y.
Numeral `137451921129154426`.
