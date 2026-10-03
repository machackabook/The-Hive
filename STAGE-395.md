# Stage 395 — hold infinity y shared with torus y (2026-10-03 16:06 CDT)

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
Infinity and torus share one lift. `noteSessionInfinityYHold` lives on gaia-visualizer and confirms:

- `y = minor * sin(phi) * sin(t * 0.5 + idx)` on both arms
- equator `phi = 0` keeps y `0`
- crest `phi = π/2`, `t = π`, `idx = 0`, `minor = 3` keeps y `3`
- lane phase uses `idx`, not a separate offset
- hamiltonian lift `sin(t) * 2` is not this formula
- triangular lane `(idx % 3 - 1) * major * 0.5` is not this formula
- paste is not rewritten. No session case was added.

## Next
- 396 hold hamiltonian lift `sin(t) * 2` independent of idx
- 397 hold triangular lane `(idx % 3 - 1) * major * 0.5`
- 398 hold lemniscate scale `major * 1.5`

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
