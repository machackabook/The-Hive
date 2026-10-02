# Stage 368 — session hamiltonian ignores phi and minor (2026-10-01 20:08 CDT)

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
Hamiltonian case only. `noteSessionHamiltonianIgnore` confirms the paste sets `hScale = major`, then:

- `x = hScale * cos(theta * 3) * cos(theta)`
- `z = hScale * cos(theta * 3) * sin(theta)`
- `y = hScale * sin(theta * 3) + sin(t) * 2`

`phi` is not read. `minor` is not read. The `* 2` on Y is a constant, not the tube radius. Living `evaluateChatKernelInto` / `hamiltonianPath` already match. The paste is not rewritten. No session case was added.

## Next
- 369 session torus reuses the same phi in cos and both sin terms (document only)
- 370 session triangular floor snaps theta to 2π/3 (document only)
- 371 session infinity y shares the torus tube formula `minor * sin(phi) * sin(t * 0.5 + idx)` (document only)

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
