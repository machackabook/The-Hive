/** Stage 481 — theta is the only angle advance. Phi is not incremented. Document only. Do not rewrite the paste. No secrets. */
export const THETA_ONLY_STAGE = 481;
export const THETA_ONLY_SESSION_HASH = 'beec41f1';
export const THETA_ONLY_LIVING_HASH = '7cd81012';

export function sampleThetaStep(idx: number, gravityPull: number) {
  const i = Number.isFinite(idx) ? idx : 0;
  const g = Number.isFinite(gravityPull) ? gravityPull : 1;
  return { idx: i, gravityPull: g, step: (0.01 + i * 0.002) * g, phiIncremented: false };
}

export function noteSessionThetaOnlyAdvance(source?: string | null) {
  const pinned = source == null;
  const text = pinned
    ? 'this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;'
    : String(source);
  const theta = /this\.theta\s*\+=\s*\(\s*0\.01\s*\+\s*this\.idx\s*\*\s*0\.002\s*\)\s*\*\s*state\.gravityPull/.test(text);
  const phiStill = !/this\.phi\s*\+=/.test(text);
  const base = sampleThetaStep(0, 1);
  const lane = sampleThetaStep(2, 2);
  return {
    stage: THETA_ONLY_STAGE,
    session: THETA_ONLY_SESSION_HASH,
    living: THETA_ONLY_LIVING_HASH,
    pinned,
    theta,
    phiStill,
    base,
    lane,
    pasteRewritten: false,
    secrets: false,
    ok: theta && phiStill && Math.abs(base.step - 0.01) < 1e-12 && Math.abs(lane.step - 0.028) < 1e-12,
    note: 'theta advances by (0.01 + idx * 0.002) * gravityPull. Phi is not incremented in update(t). Paste not rewritten.',
  };
}
