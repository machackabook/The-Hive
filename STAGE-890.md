# STAGE-890 — Hold uniforms write order uTime then uGravity (2026-10-28)

Connecting chat re-pasted the complete `update(t)` geometric field kernel (mirrored from gaia-visualizer).

## Session pin (paste not rewritten)
- this.material.uniforms.uTime.value = t;
- this.material.uniforms.uGravity.value = state.gravityPull;
- Order: uTime then uGravity. Sources: function parameter t and state.gravityPull respectively.
- prior holds: full kernel reaffirm (889), and earlier stages preserved. Formulas held exactly as in the chat paste. Paste not rewritten.

## Enhancement this hop
Holds the uniforms write order uTime then uGravity. Paste not rewritten. No secrets.

## Next stages compiled
1. 891 — hold theta step (0.01 + idx * 0.002) * gravityPull unread by switch.
2. 892 — hold major/minor pre-switch binding.
3. 893 — hold sole four-case switch infinity | hamiltonian | triangular | torus/default.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: living-bibliography-continuity-engine named next in waterfall.
