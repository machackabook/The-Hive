# Stage 421 — infinity denom shared by x and z only (2026-10-04 21:07 CDT)

Connecting chat re-pasted `update(t)` (infinity | hamiltonian | triangular | torus).

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- infinity `scale = major * 1.5` (not hamiltonian `hScale = major`)
- `denom = 1 + sin(theta)^2` shared by x and z
- y is the shared tube and is not divided by denom

## Enhancement this hop
- theta 0, major 10, minor 3, phi 0, t 0 → denom 1, (15, 0, 0)
- theta π/4 → denom 1.5; y still does not use denom
- checker: `noteSessionInfinityDenomOnly`, compiled by `compileSessionStage421`
- paste not rewritten. No secrets.

Next: 422 triangular sector snap `2π/3`, 423 torus tube radius on x and z only, 424 infinity y stays the shared tube.
