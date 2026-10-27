# STAGE-907 — hold major/minor pre-switch assignment (2026-10-27)

Connecting chat re-pasted the complete `update(t)`.

## Kernel held (paste not rewritten)
- major = 10 + (this.idx * 2)
- minor = 3 + (state.toroidalWeave * 2)
- both assigned before switch(targetState.geometry)
- major unread by gravityPull; minor takes toroidalWeave
- hamiltonian ignores minor

## Enhancement
Holds the pre-switch radius assignment exactly. Paste not rewritten. Living path may reuse targets.

Next: hold switch sole four-case.
Numeral 137451921129154222.
