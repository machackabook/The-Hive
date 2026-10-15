# Stage 645 — parallel hold torus/default tube on x/z only; y shared (2026-10-15)

Connecting chat re-pasted the complete `update(t)` for the geometric field. Parallel pin from gaia-visualizer hop 645.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- torus/default:
    x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
    z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
    y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
- Tube on x/z. y shared with infinity. Phi used. Default falls through.
- Paste not rewritten. No secrets.

## Compiled next stages
1. 646 — hold final lerp session allocates new THREE.Vector3 alpha 0.05.
2. 647 — hold theta step as (0.01 + idx * 0.002) * gravityPull.

Numeral 137451921129154222.
Primary enhancement seated on gaia-visualizer.
