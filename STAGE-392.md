# Stage 392 — hold lemniscate denom 1 + sin(theta)^2 (2026-10-03 12:06 CDT)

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
Infinity arm only. `noteSessionLemniscateDenomHold` lives on gaia-visualizer and confirms:

- `denom = 1 + sin(theta)^2`, always in `[1, 2]`
- origin `theta = 0`, `major = 10` keeps `denom = 1`, `x = 15`, `z = 0`
- pole `theta = π/2` keeps `denom = 2`, `x = 0`, `z = 0`
- quarter `theta = π/4` keeps `denom = 1.5`
- lane `idx = 1` keeps `scale = 18`
- y does not read denom
- paste is not rewritten. No session case was added.

## Next
- 393 hold hamiltonian `theta * 3`
- 394 hold triangular floor to `2π/3`
- 395 hold infinity y shared with torus y

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
