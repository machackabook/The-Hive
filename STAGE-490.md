# Stage 490 — hamiltonian lift unread by hScale (2026-10-07 23:06 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull`
- `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- hamiltonian y is `hScale * sin(theta * 3) + (sin(t) * 2)`
- lift `(sin(t) * 2)` does not read `hScale`, `phi`, or `minor`
- session paste still calls `lerp(new THREE.Vector3(x, y, z), 0.05)`
- session hash `beec41f1` held. Living hash `7cd81012` held.

## Enhancement this hop
Checker lives on gaia-visualizer: `noteSessionHamiltonianLift` / `compileSessionStage490` in `src/sessionHamiltonianLift.js`.
Sample hScale 10 or 100, theta 0, t π/2 keeps lift `2`.
Paste not rewritten. Klein / hopf / figure8 / trefoil / mobius stay runtime-only.

## Next
- 491 minor = 3 + toroidalWeave * 2 is the only weave consumer in the radii block
- 492 uTime then uGravity are the only material writes
- 493 infinity denom `1 + sin(theta)^2` shared by x and z only

Numeral `137451921129154490`.
