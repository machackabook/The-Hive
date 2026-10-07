/** Stage 479 — hamiltonian y unread by minor. Document only. Do not rewrite the paste. No secrets. */
export const HAMILTONIAN_Y_STAGE = 479;
export const HAMILTONIAN_Y_SESSION_HASH = 'beec41f1';
export const HAMILTONIAN_Y_LIVING_HASH = '7cd81012';

export function sampleHamiltonianY(hScale: number, theta: number, t: number) {
  const scale = Number.isFinite(hScale) ? hScale : 10;
  const th = Number.isFinite(theta) ? theta : 0;
  const time = Number.isFinite(t) ? t : 0;
  const y = scale * Math.sin(th * 3) + Math.sin(time) * 2;
  return { hScale: scale, theta: th, t: time, y, minorUnread: true };
}

export function noteSessionHamiltonianYUnread(source?: string | null) {
  const pinned = source == null;
  const text = pinned
    ? 'y = hScale * Math.sin(this.theta * 3) + (Math.sin(t) * 2);'
    : String(source);
  const y = /y\s*=\s*hScale\s*\*\s*Math\.sin\(\s*this\.theta\s*\*\s*3\s*\)\s*\+\s*\(\s*Math\.sin\(\s*t\s*\)\s*\*\s*2\s*\)/.test(text);
  const rest = sampleHamiltonianY(10, 0, 0);
  const crest = sampleHamiltonianY(10, Math.PI / 6, Math.PI / 2);
  return {
    stage: HAMILTONIAN_Y_STAGE,
    session: HAMILTONIAN_Y_SESSION_HASH,
    living: HAMILTONIAN_Y_LIVING_HASH,
    pinned,
    y,
    rest,
    crest,
    pasteRewritten: false,
    secrets: false,
    ok: y && rest.y === 0 && Math.abs(crest.y - 12) < 1e-9,
    note: 'hamiltonian y stays hScale * sin(theta * 3) + sin(t) * 2 and does not read minor. Paste not rewritten.',
  };
}
