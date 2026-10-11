# Stage 555 — hold switch(targetState.geometry) as sole case dispatch (2026-10-10 20:08 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- session hash `beec41f1`. Living hash `7cd81012`.
- sole dispatch is `switch(targetState.geometry)` with exactly four cases: 'infinity', 'hamiltonian', 'triangular', and 'torus' (with default falling through to torus).
- no additional cases, no if/else geometry selection, no external dispatch.
- each case computes x, y, z then falls through or breaks; final lerp always executes.
- paste not rewritten. No secrets.

## Enhancement this hop
- geometry switch held as the single evaluation point for the four parametric forms.
- infinity uses Lemniscate of Bernoulli; hamiltonian uses 3-frequency spherical; triangular uses modulo-3 lattice; torus is the default parametric form.

## Next
- 556 hold theta increment form (0.01 + this.idx * 0.002) * state.gravityPull
- 557 hold final lerp(new THREE.Vector3(x, y, z), 0.05)
- 558 hold uniform write order uTime then uGravity

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat.
Numeral `137451921129154222`.
