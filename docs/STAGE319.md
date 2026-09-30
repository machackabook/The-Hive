# Stage 319 — 2026-09-28 12:06 CDT

Session `update(t)` re-confirmed from the connecting chat paste.

- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- `lerp(new THREE.Vector3(x, y, z), 0.05)` on the session paste

FNV-1a of that paste: `beec41f1` — matches `CHAT_KERNEL_SESSION_HASH`.
Living runtime hash stays `7cd81012` (phi weave, uniform guards, reused `_kernelTarget`, gravity-scaled lerp alpha).

Session switch stays infinity | hamiltonian | triangular | torus.
Klein / hopf / figure8 / trefoil / mobius stay out of the session switch (`kleinInSession: false`).

## Stage 319 living delta
- Guard `this.material.uniforms.uTime` / `uGravity` before write.
- `this.phi += 0.007 * state.toroidalWeave`.
- Finite-guard x/y/z.
- Reuse `_kernelTarget` instead of allocating Vector3 each frame.
- Lerp alpha = `0.05 * clamp(gravityPull, 0.15, 1.85)` so pull modulates settle rate without breaking the documented 0.05 session contract.
