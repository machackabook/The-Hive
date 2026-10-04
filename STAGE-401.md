# Stage 401 — hold hamiltonian hScale = major (2026-10-04 16:06 CDT)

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
Hamiltonian scale is major, not the lemniscate factor. `noteSessionHamiltonianScaleHold` lives on gaia-visualizer and confirms:

- `const hScale = major` (factor 1)
- infinity scale stays `major * 1.5` on that arm only
- major 10 / theta 0 / t 0 → hScale 10, x 10, z 0, y 0 (lemniscate would be 15)
- theta = π/2 keeps hScale 10 and drops the triple-angle ring (y -10)
- major 14 → hScale 14 against lemniscate scale 21
- lift stays `sin(t) * 2` and does not take minor or hScale
- paste is not rewritten. No session case was added.

## Next
- 402 hold default fallthrough sharing the torus tube radius
- 403 hold triangular sector snap independent of the y ripple
- 404 hold hamiltonian lift `sin(t) * 2` independent of hScale

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
