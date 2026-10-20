# STAGE-761 — Parallel pin: Hold uniforms write order uTime then uGravity before theta step (2026-10-20)

Connecting chat re-pasted the complete `update(t)` for the geometric field.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- this.material.uniforms.uTime.value = t;
- this.material.uniforms.uGravity.value = state.gravityPull;
- Order held: uTime then uGravity. Precedes theta. Paste not rewritten. No secrets.
- Checker lives on gaia-visualizer.

## Compiled next stages
1. 762 — hold theta step and major/minor before switch.
2. 763 — hold switch sole four-case.

Numeral 137451921129154222.
Connecting: gaia-visualizer stage pins advanced in parallel.
