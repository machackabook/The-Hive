# Stage 502 — triangular tAngle stays unread by the theta * 5 weave (2026-10-08 19:09 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- triangular arm: `const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));`
- x and z add `minor * Math.cos(this.theta * 5)` and `minor * Math.sin(this.theta * 5)` beside the snap
- the tAngle assignment does not read `theta * 5`
- sample: theta `1`, sector `2π/3`, tAngle `0`, weave `5`
- session hash `beec41f1` held. Living hash `7cd81012` held.
- prior hold remains: infinity y is the shared tube and does not read scale

## Enhancement this hop
Checker lives on gaia-visualizer: `noteSessionTriangularTAngleUnread` / `compileSessionStage502` in `src/sessionTriangularTAngleUnread.js`.
Band `compileSessionStages501to502`.
Paste not rewritten.

## Next
- 503 hamiltonian lift stays unread by hScale
- 504 session lerp alpha stays the literal 0.05
- 505 major = `10 + idx * 2` stays assigned before the switch

Numeral `137451921129154502`.
