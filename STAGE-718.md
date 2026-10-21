# Stage 718 — hold torus/default tube radius (major + minor * cos(phi)) on x/z only; y shared infinity formula (2026-10-21)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull`
- `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- session paste still calls `lerp(new THREE.Vector3(x, y, z), 0.05)`
- session hash `beec41f1` held. Living hash `7cd81012` held.
- Klein / hopf / figure8 / trefoil / mobius stay runtime-only (not in the session switch).

## Enhancement this hop
Torus / default case holds:

```js
x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
```

- Tube radius `(major + minor * cos(phi))` shared by x and z only.
- Y shares the infinity formula: `minor * sin(phi) * sin(t * 0.5 + idx)`.
- Phi remains external / unread for assignment inside the session paste.
- Paste not rewritten. No session case added. Extras remain off the switch.

## Next
- 719 hold lerp alpha 0.05 and new THREE.Vector3 allocation in session paste.
- 720 hold phi external driver.
- Memory engrams into Drive folder `CRYPTIC-HEARTBEAT-NEXUS-ROOT` (14, ongoing).

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`. No secrets.
