# Stage 616 — hold final lerp session allocates Vector3 alpha 0.05 (2026-10-12 23:06 CDT)

Connecting chat re-pasted session `update(t)` (infinity | hamiltonian | triangular | torus).
Raw paste FNV-1a `beec41f1`. Living hash `7cd81012`.

This hop holds the session lerp line `this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05)`. Alpha is the literal `0.05` and is not multiplied by `gravityPull`. Living path may still reuse `_kernelTarget`. Prior hold remains: theta step (615).
