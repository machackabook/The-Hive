# Stage 386 — hold session torus y unless the paste changes (2026-10-03 10:08 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull`
- `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- session paste still calls `lerp(new THREE.Vector3(x, y, z), 0.05)`
- session hash `beec41f1` held. Living hash `7cd81012` held.
- Klein / hopf / figure8 / trefoil / mobius stay runtime-only.

## Enhancement this hop
`noteSessionTorusHold` re-confirms `y = minor * sin(phi) * sin(t * 0.5 + idx)`. Equator y = 0, time node y = 0, crest y = 3, lane y = `5 * sin(π/2 + 1)`. Infinity shares the lift. Paste not rewritten.

## Next
- 387 hold the four-case switch
- 388 tube identity
- 389 hold lerp alpha 0.05

Numeral `137451921129154222`. No secrets.
