# Stage 422 — triangular sector snap stays 2π/3 (2026-10-04 22:06 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- triangular `tAngle = floor(theta / (2π/3)) * (2π/3)`
- ripple `theta * 5` stays on x and z
- y is the idx sector `(idx % 3 - 1) * major * 0.5 + sin(t) * minor`

## Enhancement this hop
- theta 0, major 10, minor 3, t 0, idx 0 → tAngle 0, (13, -5, 0)
- theta just under 2π/3 stays sector 0; theta at 2π/3 snaps to sector 1
- checker: `noteSessionTriangularSectorSnap`, compiled by `compileSessionStage422`
- paste not rewritten. No secrets.

Next: 423 torus tube radius on x and z only, 424 infinity y stays the shared tube, 425 triangular y stays the idx sector.
