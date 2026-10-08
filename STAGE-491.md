# Stage 491 — radii weave consumer is minor only (2026-10-08 09:08 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull`
- `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2`
- major does not read `toroidalWeave`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- session paste still calls `lerp(new THREE.Vector3(x, y, z), 0.05)`
- session hash `beec41f1` held. Living hash `7cd81012` held.

## Enhancement this hop
Checker lives on gaia-visualizer: `noteSessionRadiiWeave` / `compileSessionStage491` in `src/sessionRadiiWeave.js`.
Sample idx 0 weave 0 keeps minor `3` and major `10`. idx 4 weave 1.5 keeps major `18` and minor `6`.
Paste not rewritten. Klein / hopf / figure8 / trefoil / mobius stay runtime-only.

## Next
- 492 uTime then uGravity are the only material writes
- 493 infinity denom `1 + sin(theta)^2` shared by x and z only
- 494 triangular sector snap unread by the theta*5 weave

Numeral `137451921129154491`.
