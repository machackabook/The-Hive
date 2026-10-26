# STAGE-866 — hold theta step (0.01 + this.idx * 0.002) * state.gravityPull unread by the geometry switch (2026-10-26)

Connecting chat re-pasted `update(t)`.

## Session pin
- uniforms `uTime` / `uGravity`
- `theta += (0.01 + idx * 0.002) * gravityPull` — unread by switch
- `major = 10 + idx * 2`, `minor = 3 + toroidalWeave * 2`
- geometries: infinity (lemniscate) | hamiltonian | triangular | torus default
- lerp(new THREE.Vector3(x, y, z), 0.05)

## Next stages compiled
- 867: major/minor assigned before switch
- 868: phi external
- 869: session allocates new Vector3

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
