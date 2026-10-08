# Stage 495 — shared y tube identical on infinity and torus, unread by tube radius (2026-10-08 11:08 CDT)

Connecting chat re-pasted `update(t)`.

## Session pin
- infinity y and torus/default y are the same line: `minor * sin(phi) * sin(t * 0.5 + idx)`
- that line does not read tube radius `(major + minor * cos(phi))`
- torus still applies the tube radius to x and z only
- session hash `beec41f1` held. Living hash `7cd81012` held.

## Enhancement this hop
Checker lives on gaia-visualizer: `noteSessionSharedYUnread` / `compileSessionStage495` in `src/sessionSharedYUnread.js`.
Stage 478 still holds the shared tube against the other cases. This hop adds the unread-by-tube-radius pin.
Paste not rewritten.

## Next
- 496 theta step stays `(0.01 + idx * 0.002) * gravityPull`
- 497 lerp alpha stays the literal 0.05
- 498 lemniscate scale stays `major * 1.5`, unread by minor

Numeral `137451921129154495`.
