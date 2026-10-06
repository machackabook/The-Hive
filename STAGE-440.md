# Stage 440 — lerp alpha stays 0.05 and is not scaled by gravityPull (2026-10-06 10:08 CDT)

Connecting chat re-pasted session `update(t)` (infinity | hamiltonian | triangular | torus).
Raw paste FNV-1a `beec41f1`. Living hash `7cd81012`.

This hop holds the session lerp line `this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05)`. Alpha is the literal `0.05` and is not multiplied by `gravityPull`. Living path may still reuse `_kernelTarget`. Prior hold remains: default falls through to torus (439).

Checkers live on gaia-visualizer (`noteSessionLerpAlphaUnscaled`, `compileSessionStage440`) and are mirrored here as the stage pin. Public band `hamiltoniansingularity.ai` stays on the living HUD path only. Envelope `next: 441`. Do not fold extras or blend into the four-case chat switch. GPU/TF auto-enable at `?nodes=` > 1024. `NODE_CAP` 16384 + instanceOffset bind live.
Numeral `137451921129154440`. Paste not rewritten. No secrets.
