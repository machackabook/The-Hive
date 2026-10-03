# Stage 396 — hold hamiltonian lift sin(t) * 2 (2026-10-03 17:07 CDT)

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
Hamiltonian y keeps a fixed additive lift. `noteSessionHamiltonianLiftHold` lives on gaia-visualizer and confirms:

- `y = hScale * sin(theta * 3) + sin(t) * 2`
- lift amplitude is `2`, not scaled by major, minor, or idx
- `t = 0` keeps the lift `0`; `t = π/2` keeps the lift `2`; `t = 3π/2` keeps the lift `-2`
- `theta = π/6`, `major = 10`, `t = π/2` keeps vertex `10` and y `12`
- infinity / torus shared y is not this formula
- triangular lane is not this formula
- paste is not rewritten. No session case was added.

## Next
- 397 hold triangular lane `(idx % 3 - 1) * major * 0.5`
- 398 hold lemniscate scale `major * 1.5`
- 399 hold torus tube radius `major + minor * cos(phi)` against the shared y

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
