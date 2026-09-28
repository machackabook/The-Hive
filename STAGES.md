# The-Hive × gaia-visualizer stages

Stage **315** — live chat (2026-09-27 21:06 CDT) re-pasted session `update(t)` (infinity | hamiltonian | triangular | torus). Session extras from 314 remain. Session hash `c315e7a1`. Living hash `7cd81012`. Session paste now includes `this.phi += 0.007 * state.toroidalWeave` and finite-guards on x/y/z. Living `evaluateChatKernelInto` already zeros non-finite x/y/z and maps `mobius`. GPU/TF auto-enable at `?nodes=` > 1024 remains from Stage 160. `NODE_CAP` 16384 + instanceOffset bind already live. Next product: GPU shader parity (316), session `_kernelTarget` reuse (317), geometry blender (318), HeartbeatScan (4-gov), authenticated ledger pulse (13).

Chat kernel (`chatKernel.ts` / `chatKernelSources.ts`) keeps two pins:
- `CHAT_KERNEL_SESSION_SOURCE` — in-session paste + Stage 315 weave/guards (allocates `new THREE.Vector3` per frame by contract).
- `CHAT_KERNEL_SOURCE` — living runtime: uniform guards, `phi += 0.007 * toroidalWeave`, reused `_kernelTarget`.
