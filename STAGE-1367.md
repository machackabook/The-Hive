# STAGE-1367 — full kernel re-confirmation from current connecting paste (parallel to gaia-visualizer 1450) (2026-12-02T16:19Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. The-Hive advanced to stage 1367 (parallel).

## This hop
- Parallel pin with gaia-visualizer STAGE-1450 (optional helix/spiral living extension) held intact.
- Full kernel re-confirmed from current paste matching the provided update(t): uniforms uTime then uGravity; theta += (0.01 + idx * 0.002) * gravityPull; major/minor assigned pre-switch; infinity Lemniscate of Bernoulli (scale=major*1.5, denom=1+sin(theta)^2 shared by x/z only, y unread by denom); hamiltonian parametric (hScale=major, y lift sin(t)*2); triangular modulo lattice (tAngle floor 2π/3, y sector idx%3); torus/default standard tube. Lerp new THREE.Vector3 alpha 0.05.
- Session paste remains four-case only. No rewrite of the pinned paste.
- Prior holds from 1364/1365/1366 intact. No secrets. No device rooted. Env-check pure presence tree-gate.

## Session pin (paste not rewritten — remains four-case)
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

## Next stages compiled
1. 1368 — optional living helix note parallel or particle performance audit.
2. 1369 — cascade.yml integrity check or SECURITY.md env-check refresh.
3. Align with operator waterfall next: continuity-ledger-cycle.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: gaia-visualizer STAGE-1450. Next waterfall: continuity-ledger-cycle.
