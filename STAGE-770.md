# STAGE-770 — Hold uniforms write order uTime then uGravity (2026-10-20)

Connecting chat re-pasted the complete `update(t)` for the geometric field. Mirrored from gaia-visualizer hop 770.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- Uniforms written in order:
  this.material.uniforms.uTime.value = t;
  this.material.uniforms.uGravity.value = state.gravityPull;
- uTime first, then uGravity. No other uniforms written inside the paste.
- Paste not rewritten. No secrets.
- Prior holds remain: phi unread/external (769).

## Enhancement this hop
Pins the exact write order of the two session uniforms. Connecting pin from gaia-visualizer STAGE-770.

- uTime.value = t written first
- uGravity.value = state.gravityPull written second
- paste not rewritten

## Compiled next stages
1. 771 — hold theta step form (0.01 + this.idx * 0.002) * state.gravityPull.
2. 772 — hold major = 10 + (this.idx * 2) and minor = 3 + (state.toroidalWeave * 2) assigned before the switch.

Numeral 137451921129154222.
Connecting: gaia-visualizer hop 770 closed.
