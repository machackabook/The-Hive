# Stage 399 — hold torus tube radius major + minor * cos(phi) (2026-10-03 20:08 CDT)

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
Torus and default arms share a tube radius. `noteSessionTorusTubeRadiusHold` lives on gaia-visualizer and confirms:

- tubeRadius = `major + minor * cos(phi)`
- major 10, minor 3, phi 0 → 13; phi π/2 → 10; phi π → 7; major 12, minor 5, phi 0 → 17
- x and z multiply that radius; shared y does not
- y stays `minor * sin(phi) * sin(t * 0.5 + idx)`
- radius ignores t, idx, theta, and gravityPull
- infinity scale `major * 1.5` from stage 398 stays on that arm only
- paste is not rewritten. No session case was added.

## Next
- 400 hold triangular ripple `sin(t) * minor` separate from the lane
- 401 hold hamiltonian `hScale = major` (not the lemniscate 1.5)
- 402 hold default fallthrough sharing the torus tube radius

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
