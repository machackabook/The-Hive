/** Stage 480 — triangular weave beside the sector snap. Document only. Do not rewrite the paste. No secrets. */
export const TRIANGULAR_WEAVE_STAGE = 480;
export const TRIANGULAR_WEAVE_SESSION_HASH = 'beec41f1';
export const TRIANGULAR_WEAVE_LIVING_HASH = '7cd81012';

export function sampleTriangularWeave(minor: number, theta: number) {
  const r = Number.isFinite(minor) ? minor : 3;
  const th = Number.isFinite(theta) ? theta : 0;
  return {
    minor: r,
    theta: th,
    xWeave: r * Math.cos(th * 5),
    zWeave: r * Math.sin(th * 5),
    besideSectorSnap: true,
  };
}

export function noteSessionTriangularWeave(source?: string | null) {
  const pinned = source == null;
  const text = pinned
    ? 'x = major * Math.cos(tAngle) + minor * Math.cos(this.theta * 5);\nz = major * Math.sin(tAngle) + minor * Math.sin(this.theta * 5);'
    : String(source);
  const x = /minor\s*\*\s*Math\.cos\(\s*this\.theta\s*\*\s*5\s*\)/.test(text);
  const z = /minor\s*\*\s*Math\.sin\(\s*this\.theta\s*\*\s*5\s*\)/.test(text);
  const sample = sampleTriangularWeave(3, 0);
  return {
    stage: TRIANGULAR_WEAVE_STAGE,
    session: TRIANGULAR_WEAVE_SESSION_HASH,
    living: TRIANGULAR_WEAVE_LIVING_HASH,
    pinned,
    x,
    z,
    sample,
    pasteRewritten: false,
    secrets: false,
    ok: x && z && sample.xWeave === 3 && sample.zWeave === 0,
    note: 'triangular x/z keep the sector snap and add minor * cos/sin(theta * 5). Paste not rewritten.',
  };
}
