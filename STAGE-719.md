# STAGE-719 — Hold lerp alpha 0.05 and session new Vector3 allocation (living reuses _kernelTarget) (2026-10-18)

Connecting chat re-pasted the complete `update(t)` for the geometric field.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- final lerp: this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05);
- Alpha 0.05 held. Session allocates; living reuses _kernelTarget.
- Paste not rewritten. No secrets.
- Checker lives on gaia-visualizer. Parallel pin advanced.

## Compiled next stages
1. 720 — hold phi unread (no assignment in session paste).
2. 721 — hold full update(t) kernel as pinned session source.

Numeral 137451921129154222.
Connecting: gaia-visualizer (primary), Cryptic-Heartbeat and others.
