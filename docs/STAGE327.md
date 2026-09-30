# Stage 327 — compiled next stages (2026-09-28 19:06 CDT)

Connecting chat re-pasted the living `update(t)` contract.
Session geometries remain **infinity | hamiltonian | triangular | torus**.
Session lerp still allocates `new THREE.Vector3(x, y, z)` at alpha `0.05`.
FNV-1a of that paste: `beec41f1` — matches `CHAT_KERNEL_SESSION_HASH`.
Living hash remains `7cd81012`.

Living path (not in the paste):
- Guard `uTime` / `uGravity` / optional `uWeave` / `uBlend` / `uPhi`
- `phi += 0.007 * toroidalWeave`
- Finite-guard x/y/z
- Reused `_kernelTarget` via `applyChatKernelTarget`
- Gravity-scaled lerp on the living path only

Klein / hopf / figure8 / trefoil / mobius stay runtime-only.

The-Hive kernel `STAGE = 327`. gaia-visualizer `STAGE = 327`.

## Next stages
- GPU / TF shader parity for extras (evaluateKernel.glsl.js)
- HeartbeatScan 4-gov
- Authenticated ledger pulse
- Quine / NexusStudio weave sliders
