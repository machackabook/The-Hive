# STAGE-726 — Parallel hold of major/minor before switch, sole four-case dispatch, theta step (2026-10-19)

Connecting chat re-pasted the complete `update(t)` for the geometric field. Parallel to gaia-visualizer stages 731-733.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- major = 10 + (this.idx * 2), minor = 3 + (state.toroidalWeave * 2) assigned before switch.
- switch(targetState.geometry) sole four-case: infinity, hamiltonian, triangular, torus/default.
- theta += (0.01 + this.idx * 0.002) * state.gravityPull.
- Formulas held exactly as in the chat paste.
- Prior holds remain: hop 725 waterfall realigned.
- Paste not rewritten. No secrets.

## Compiled next stages
1. 727 — hold infinity lemniscate scale/denom.
2. 728 — hold hamiltonian hScale and y lift.
3. 729 — hold triangular floor and y sector.

Numeral 137451921129154222.
Connecting: gaia-visualizer stages 731-733 compiled in parallel.
