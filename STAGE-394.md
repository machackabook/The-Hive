# Stage 394 — hold triangular sector angle (2026-10-03 15:06 CDT)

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
Triangular arm only. `noteSessionTriangularSectorHold` lives on gaia-visualizer and confirms:

- `tAngle = floor(theta / (2π/3)) * (2π/3)`
- three vertices at bins 0, 1, 2: `(10, 0)`, `(-5, 5√3)`, `(-5, -5√3)` for major 10
- just below `2π/3` stays bin 0
- ripple `theta * 5` is not snapped
- lane `(idx % 3 - 1) * major * 0.5`
- paste is not rewritten. No session case was added.

## Next
- 395 hold infinity y shared with torus y
- 396 hold hamiltonian lift `sin(t) * 2` independent of idx
- 397 hold triangular lane `(idx % 3 - 1) * major * 0.5`

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
