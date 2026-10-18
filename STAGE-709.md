# Stage 709 — parallel hold torus/default tube on x/z only; y shared with infinity (2026-10-17)

Connecting chat re-pasted the complete `update(t)` for the geometric field. Parallel pin from gaia-visualizer hop 709.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- Torus / default case:
  x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
  z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
  y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
- Tube radius shared by x and z only. Y shared with infinity. Default falls through to torus. Paste not rewritten. No secrets.
- Prior holds remain from gaia-visualizer: triangular floor (708), etc.

## Compiled next stages
1. 710 — hold final lerp session allocates new THREE.Vector3(x, y, z) alpha 0.05.
2. 711 — hold theta step as (0.01 + this.idx * 0.002) * state.gravityPull.
3. 712 — hold uniforms written uTime then uGravity.

Numeral 137451921129154222.
Connecting: gaia-visualizer stage 709 advanced. This is parallel pin.
