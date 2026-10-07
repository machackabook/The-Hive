# Stage 466 — hold lerp alpha as the literal 0.05, unscaled by gravityPull (2026-10-07 10:08 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- close line stays `this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05)`
- alpha is the literal `0.05`. `state.gravityPull` does not scale it
- switch stays infinity | hamiltonian | triangular | torus

## Enhancement this hop
- checker lives on gaia-visualizer: `src/sessionLerpAlpha.js`
- bundle `compileSessionStages451to466`
- paste not rewritten. No secrets.

Next: 467 lemniscate z stays `sin(theta) * cos(theta)` over the same denom, 468 theta step stays the product `(0.01 + idx * 0.002) * gravityPull`, 469 uniform writes stay `uTime` then `uGravity`.
Numeral `137451921129154466`.
