# Stage 397 — hold triangular lane (idx % 3 - 1) * major * 0.5 (2026-10-03 18:07 CDT)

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
Triangular y keeps a three-bin lane. `noteSessionTriangularLaneHold` lives on gaia-visualizer and confirms:

- lane = `(idx % 3 - 1) * major * 0.5`
- bins are -1, 0, +1 of `major / 2` (idx 0 → -5, idx 1 → 0, idx 2 → 5 at major 10)
- idx 3 wraps to the same lane as idx 0
- lane scales with major (idx 2, major 14 → 7) and ignores theta, phi, and t
- ripple `sin(t) * minor` stays off the lane
- infinity / torus shared y and hamiltonian lift are not this formula
- paste is not rewritten. No session case was added.

## Next
- 398 hold lemniscate scale `major * 1.5`
- 399 hold torus tube radius `major + minor * cos(phi)` against the shared y
- 400 hold triangular ripple `sin(t) * minor` separate from the lane

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
