# Stage 393 — hold hamiltonian frequency-3 vertex map (2026-10-03 14:06 CDT)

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
Hamiltonian arm only. `noteSessionHamiltonianFreqHold` lives on gaia-visualizer and confirms:

- multiplier is `3` on `cos(theta * 3)` and `sin(theta * 3)`
- `hScale = major`
- origin `theta = 0`, `major = 10`, `t = 0` keeps `x = 10`, `z = 0`, `y = 0`
- pole `theta = π/2` keeps `x = 0`, `z = 0`, `yBase = -10`
- sixth `theta = π/6` keeps `yBase = 10`
- third `theta = π/3` keeps `x = -5`
- lane `idx = 1` keeps `x = 12`
- lift `sin(t) * 2` does not read idx
- identity `x^2 + z^2 = (hScale * cos(3 theta))^2`
- paste is not rewritten. No session case was added.

## Next
- 394 hold triangular floor to `2π/3`
- 395 hold infinity y shared with torus y
- 396 hold hamiltonian lift `sin(t) * 2` independent of idx

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
