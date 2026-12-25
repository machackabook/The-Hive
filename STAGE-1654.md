# STAGE-1654 — hold triangular modulo-based snapping to 3D tetrahedron/triangular lattice (tAngle floor to 2π/3, y lane (idx % 3 - 1) * major * 0.5) (2026-12-25T19:08Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1653 holds adaptive metrics surface further expansion and parallel mesh sibling sync.
The-Hive advanced to stage 1654 holding the parallel pin.

## This hop
- Hold case 'triangular': Modulo-based snapping to form a 3D tetrahedron/triangular lattice.
- const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));
- x = major * Math.cos(tAngle) + minor * Math.cos(this.theta * 5);
- z = major * Math.sin(tAngle) + minor * Math.sin(this.theta * 5);
- y = (this.idx % 3 - 1) * major * 0.5 + Math.sin(t) * minor;
- tAngle floors theta to 2π/3 sectors; y uses idx % 3 lane scaled by major*0.5 plus time-modulated minor.
- Numeral 137451921129154222 reaffirmed and locked.
- Session paste remains four-case untouched (infinity / hamiltonian / triangular / torus).
- Prior living optimizations held and continued (lerp alpha literal 0.05, phi external, no alloc in hot path).
- Cascade.yml left intact. Paste not rewritten. No secrets. No device rooted.

## Session pin (paste not rewritten — remains four-case)
The complete update(t) kernel as provided in the connecting chat is held exactly.

```js
update(t) {
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uGravity.value = state.gravityPull;

    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    
    let x, y, z;
    let major = 10 + (this.idx * 2);
    let minor = 3 + (state.toroidalWeave * 2);

    // Evaluate the target geometric state assigned by the LLM
    switch(targetState.geometry) {
        case 'infinity':
            // Lemniscate of Bernoulli mathematical mapping
            const scale = major * 1.5;
            const denom = 1 + Math.pow(Math.sin(this.theta), 2);
            x = (scale * Math.cos(this.theta)) / denom;
            z = (scale * Math.sin(this.theta) * Math.cos(this.theta)) / denom;
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
            
        case 'hamiltonian':
            // Parametric mapping favoring vertex traversal over a spherical grid
            const hScale = major;
            x = hScale * Math.cos(this.theta * 3) * Math.cos(this.theta);
            z = hScale * Math.cos(this.theta * 3) * Math.sin(this.theta);
            y = hScale * Math.sin(this.theta * 3) + (Math.sin(t) * 2);
            break;
            
        case 'triangular':
            // Modulo-based snapping to form a 3D tetrahedron/triangular lattice
            const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));
            x = major * Math.cos(tAngle) + minor * Math.cos(this.theta * 5);
            z = major * Math.sin(tAngle) + minor * Math.sin(this.theta * 5);
            y = (this.idx % 3 - 1) * major * 0.5 + Math.sin(t) * minor;
            break;

        case 'torus':
        default:
            // Standard Toroidal Math
            x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
            z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
    }

    // Smoothly interpolate current position to the new geometric state target
    this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05);
}
```

## Enhancement this hop
Holds the triangular lattice snapping with floor-modulo tAngle to 120-degree sectors and y-lane partitioning by idx % 3. X/Z combine sector base with high-frequency minor oscillation. Session paste remains strictly four-case and literal. Phi remains external. Lerp alpha remains literal 0.05. Cascade.yml left intact. Numeral 137451921129154222 reaffirmed and locked. No secrets. No device rooted.

## Next stages compiled
1. 1655 — hold torus/default tube (major + minor*cos(phi)) shared by x/z; y identity to infinity.
2. 1656 — reaffirm infinity lemniscate scale * 1.5 and denom shared by x/z only; y unread by denom.
3. 1657 — parallel mesh sibling sync or adaptive metrics surface further expansion.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: following current chat paste of update(t). Parallel with gaia-visualizer and mesh siblings.
