# Stage 482 — hold lerp alpha 0.05 as the only blend into the geometric target (2026-10-07 19:07 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- final write stays `this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05)`
- session path still allocates the Vector3; living path may reuse `_kernelTarget`
- geometries stay infinity | hamiltonian | triangular | torus
- paste not rewritten. No secrets.

Checker lives on gaia-visualizer as `noteSessionLerpAlpha` / `compileSessionStages451to482`.
Numeral `137451921129154482`.

## Compiled next stages (483+)
1. 483 — shared radii `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2` before the switch.
2. 484 — uniforms `uTime` and `uGravity` as the only material writes in `update(t)`.
3. 485 — `switch(targetState.geometry)` as the only case dispatch. Do not add session case labels.
