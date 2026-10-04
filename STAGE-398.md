# Stage 398 — hold lemniscate scale major * 1.5 (2026-10-03 19:09 CDT)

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
Infinity arm keeps a local scale. `noteSessionLemniscateScaleHold` lives on gaia-visualizer and confirms:

- scale = `major * 1.5`
- major 10 → 15, major 12 → 18, major 14 → 21
- scale ignores minor, idx, phi, t, and gravityPull
- denom `1 + sin(theta)^2` still divides x and z (stage 392); y does not use scale
- hamiltonian `hScale` stays `major`, not `major * 1.5`
- triangular lane from stage 397 is unchanged
- paste is not rewritten. No session case was added.

## Next
- 399 hold torus tube radius `major + minor * cos(phi)` against the shared y
- 400 hold triangular ripple `sin(t) * minor` separate from the lane
- 401 hold hamiltonian `hScale = major` (not the lemniscate 1.5)

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
