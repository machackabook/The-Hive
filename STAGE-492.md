# Stage 492 — uTime then uGravity are the only material writes (2026-10-08 10:07 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms written in order: `uTime = t`, then `uGravity = state.gravityPull`
- no other `this.material.uniforms` write in the paste
- `theta += (0.01 + idx * 0.002) * gravityPull`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- session paste still calls `lerp(new THREE.Vector3(x, y, z), 0.05)`
- session hash `beec41f1` held. Living hash `7cd81012` held.

## Enhancement this hop
Checker lives on gaia-visualizer: `noteSessionMaterialWrites` / `compileSessionStage492` in `src/sessionMaterialWrites.js`.
Paste not rewritten. Klein / hopf / figure8 / trefoil / mobius stay runtime-only.

## Next
- 493 infinity denom `1 + sin(theta)^2` shared by x and z only
- 494 triangular sector snap unread by the theta*5 weave
- 495 shared y tube identical on infinity and torus

Numeral `137451921129154492`.
