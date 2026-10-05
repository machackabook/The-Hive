# Stage 423 — torus tube radius shared by x and z only (2026-10-04 23:06 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- torus/default tube `(major + minor * cos(phi))` multiplies cos(theta) and sin(theta)
- y stays `minor * sin(phi) * sin(t * 0.5 + idx)` and does not take the tube

## Enhancement this hop
- theta 0, phi 0, major 10, minor 3, t 0, idx 0 → tube 13, (13, 0, 0)
- theta π/2, phi 0 → tube 13, (0, 0, 13)
- unrecognized labels fall through to the same tube
- checker: `noteSessionTorusTubeRadius`, compiled by `compileSessionStage423`
- paste not rewritten. No secrets.

Next: 424 infinity y stays the shared tube, 425 triangular y stays the idx sector, 426 hamiltonian y lift stays independent of hScale.
