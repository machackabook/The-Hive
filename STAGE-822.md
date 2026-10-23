# Stage 822 — hold full kernel uniforms order, theta step, major/minor before switch, lerp allocation (2026-10-23 18:07 CDT)

Connecting chat re-pasted the complete `update(t)` function.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- Full kernel held exactly as pasted in sessionTriangularFloor.ts PINNED_PASTE.
- uniforms uTime then uGravity; theta step (0.01 + idx*0.002)*gravityPull; major/minor before switch; sole four-case switch; lerp new Vector3 alpha 0.05.
- Phi external. No secrets. Paste not rewritten.

## Next
- 823 — hold torus/default tube.
- 824 — living path may reuse Vector3 target.

NUMERAL=137451921129154222
Connecting: gaia-visualizer hop 824 advanced in parallel.
