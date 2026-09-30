# Stage 317 — Session _kernelTarget reuse

Compiled 2026-09-27 23:06 CDT from the current session `update(t)` paste.

## Done this stage
- Reconfirmed the four-geometry user paste (infinity | hamiltonian | triangular | torus). Raw FNV-1a `beec41f1`.
- Living evaluate hash remains `7cd81012`.
- Session *enhanced* pin now reuses `this._kernelTarget` instead of `new THREE.Vector3(x, y, z)` each frame.
- Finite-guards and `this.phi += 0.007 * state.toroidalWeave` stay on the enhanced pin (315), not in the raw four-case switch.
- Klein / hopf / figure8 / trefoil / mobius remain runtime-only. Do not fold them into the chat switch until a paste includes those cases.
- GPU/TF auto at count > 1024. NODE_CAP 16384. instanceOffset 4096–16384.

## Next stages (318+)
1. Geometry blender (`state.blend` / GPU id 16).
2. GPU / TF shader parity for the five extras.
3. HeartbeatScan on HTTP mutation + WS (issue #4).
4. Authenticated `ledger_pulse`.
5. Public band hamiltoniansingularity.ai default geometry `blend`.
