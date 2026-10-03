# Stage 385 — session torus z is (major + minor * cos(phi)) * sin(theta) (2026-10-02 23:06 CDT)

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
Torus / default arm only. `noteSessionTorusZ` confirms the tube z term:

- `z = (major + minor * cos(phi)) * sin(theta)`
- equator `phi = 0`, `theta = 0`, `major = 10`, `minor = 3` keeps `z = 0`
- pole `phi = π/2`, `theta = 0` keeps `z = 0`
- quarter `theta = π/2`, `phi = 0` keeps `z = 13`
- inner `phi = π`, `theta = 0` keeps `z = 0`
- lane `idx = 1` (`major = 12`), `minor = 5`, `phi = 0`, `theta = π/2` keeps `z = 17`
- three-quarter `theta = 3π/2`, `phi = 0` keeps `z = -13`
- t and idx do not enter z
- paste is not rewritten. No session case was added.

## Next
- 386 hold session torus y unless the paste changes (already `noteSessionTorusY`)
- 387 hold the four-case switch unless the paste adds a case
- 388 document tube identity `x^2 + z^2 = (major + minor * cos(phi))^2` (document only)

Connecting repos: The-Hive, gaia-visualizer, Cryptic-Heartbeat, continuity-engine-ssos.
Numeral `137451921129154222`. No secrets.
