# Stage 400 — hold triangular ripple sin(t) * minor (2026-10-03 21:06 CDT)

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
Triangular y is lane plus ripple. `noteSessionTriangularRippleHold` lives on gaia-visualizer and confirms:

- ripple = `sin(t) * minor`
- lane stays `(idx % 3 - 1) * major * 0.5` and does not take t
- idx 0 / major 10 / t 0 / minor 3 → lane -5, ripple 0, y -5
- idx 1 at t = π/2 / minor 3 → lane 0, ripple 3, y 3
- idx 2 at the same crest keeps ripple 3 and lane 5 (y 8)
- t = 3π/2 flips the ripple to -minor without moving the lane
- ripple ignores idx, major, theta, phi, and gravityPull
- hamiltonian lift stays `sin(t) * 2`, not this ripple
- paste is not rewritten. No session case was added.

## Next
- 401 hold hamiltonian `hScale = major` (not the lemniscate 1.5)
- 402 hold default fallthrough sharing the torus tube radius
- 403 hold triangular sector snap independent of the y ripple

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
