# STAGE-1175 — hold torus/default tube (major + minor * cos(phi)) shared by x/z with y identity to infinity (2026-11-10 03:09Z)

Connecting chat re-pasted the complete `update(t)` geometric field kernel.
The-Hive advanced parallel pin to stage 1175 holding the standard toroidal mapping.

## Session pin (paste not rewritten)
- case 'torus':
- default:
    // Standard Toroidal Math
    x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
    z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
    y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
    break;
- Torus/default tube uses (major + minor * cos(phi)) shared by x and z. y identity to infinity: minor * sin(phi) * sin(t*0.5 + idx).
- prior holds: 1174 triangular floor snap to 2π/3 with minor modulation and y sector free of theta*5.
- Paste not rewritten.

## Enhancement this hop
Holds the standard toroidal math with tube radius (major + minor * cos(phi)) on x/z and y shared with infinity case. Living path matches the connecting paste. Session paste remains untouched. No secrets. No device rooted.

## Next stages compiled
1. 1176 — hold final lerp(new THREE.Vector3(x, y, z), 0.05) session alloc alpha literal.
2. 1177 — hold uniforms order uTime then uGravity and theta step * gravityPull.
3. 1178 — hold major/minor assignment provenance before switch.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos.
