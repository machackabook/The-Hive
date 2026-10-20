# STAGE-762 — Parallel pin: Hold theta step (0.01 + idx * 0.002) * gravityPull; major/minor before switch (2026-10-20)

Connecting chat re-pasted the complete `update(t)` for the geometric field.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
- let major = 10 + (this.idx * 2);
- let minor = 3 + (state.toroidalWeave * 2);
- Assigned before switch. Paste not rewritten. No secrets.
- Checker lives on gaia-visualizer.

## Compiled next stages
1. 763 — hold switch(targetState.geometry) sole four-case.
2. 764 — hold infinity denom shared by x/z.

Numeral 137451921129154222.
Connecting: gaia-visualizer stage pins advanced in parallel.
