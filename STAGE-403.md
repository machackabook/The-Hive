# Stage 403 — hold triangular sector snap independent of the y ripple (2026-10-04 09:09 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull`
- `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- session paste still calls `lerp(new THREE.Vector3(x, y, z), 0.05)`
- session hash `beec41f1` held. Living hash `7cd81012` held.
- Klein / hopf / figure8 / trefoil / mobius stay runtime-only (not in the session switch).

## Enhancement this hop
Triangular sector snap stays on theta. `noteSessionTriangularSectorSnapHold` lives on gaia-visualizer. Hive records the pin:

- `tAngle = floor(theta / (2π/3)) * (2π/3)`
- y ripple `sin(t) * minor` does not move tAngle
- x/z still add the raw `theta * 5` minor ripple beside the snapped vertex
- paste is not rewritten. No session case was added.

## Next
- 404 hold hamiltonian xz product `cos(theta * 3) * cos/sin(theta)` against hScale
- 405 hold an unrecognized geometry label on the torus fallthrough only
- 406 hold infinity denom shared by x and z, not applied to y

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat, continuity-ledger-cycle.
Numeral `137451921129154222`. No secrets.
