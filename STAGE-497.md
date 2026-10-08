# Stage 497 — lerp alpha stays the literal 0.05 (2026-10-08 13:06 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- blend: `this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05);`
- alpha is the literal `0.05`. It is not scaled by `state.gravityPull`, weave, or `t`.
- session paste still allocates `new THREE.Vector3`. Living path may reuse `_kernelTarget`.
- session hash `beec41f1` held. Living hash `7cd81012` held.

## Enhancement this hop
Checker lives on gaia-visualizer: `noteSessionLerpAlphaLiteral` / `compileSessionStage497` in `src/sessionLerpAlphaLiteral.js`.
Stage 482 still holds alpha 0.05 as the only blend. This hop pins the literal on the re-pasted body.
Paste not rewritten.

## Next
- 498 lemniscate scale stays `major * 1.5`, unread by minor
- 499 default shares the torus tube and is not a fifth session case
- 500 session paste still does not increment phi

Numeral `137451921129154497`.
