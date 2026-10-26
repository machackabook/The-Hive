# STAGE-867 — hold major = 10 + (this.idx * 2) and minor = 3 + (state.toroidalWeave * 2) assigned before the switch (2026-10-26)

Connecting chat re-pasted the complete `update(t)` for the geometric field.

## Kernel held (paste not rewritten)
- let major = 10 + (this.idx * 2);
- let minor = 3 + (state.toroidalWeave * 2);
- both assigned before switch(targetState.geometry)
- major unread by gravityPull; minor takes toroidalWeave
- theta step unread by switch (held 866)
- uniforms uTime then uGravity (held 865)
- sole four-case switch
- phi external
- lerp alpha literal 0.05; session allocates new Vector3

## Enhancement this hop
Pins the radius formulas assigned prior to geometry dispatch. Living path may cache them.

## Next stages compiled
- 868: hold phi external binding
- 869: hold session Vector3 allocation inside lerp
- 870: hold infinity lemniscate denom shared by x and z only; y unread by denom

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
