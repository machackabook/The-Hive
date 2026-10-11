/** Stage 553 — hold session major = 10 + (this.idx * 2) before switch. Document only. Do not rewrite the paste. No secrets. */
export const MAJOR_HOLD_STAGE = 553;
export const MAJOR_HOLD_SESSION_HASH = 'beec41f1';
export const MAJOR_HOLD_LIVING_HASH = '7cd81012';
export const MAJOR_HOLD_BASE = 10;
export const MAJOR_HOLD_COEFF = 2;
export const MAJOR_HOLD_EXTRAS = ['klein', 'hopf', 'figure8', 'trefoil', 'mobius'] as const;

const PINNED_PASTE = `update(t) {
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uGravity.value = state.gravityPull;
    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    let x, y, z;
    let major = 10 + (this.idx * 2);
    let minor = 3 + (state.toroidalWeave * 2);
    switch(targetState.geometry) {
        case 'infinity':
            const scale = major * 1.5;
            break;
        case 'hamiltonian':
            const hScale = major;
            break;
        case 'triangular':
            x = major * Math.cos(tAngle);
            break;
        case 'torus':
        default:
            x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
            break;
    }
    this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05);
}`;

function hasCase(source: string, name: string) {
  return new RegExp("case\\s*['\"]" + name + "['\"]").test(source || '');
}

export function sessionMajor(idx: number) {
  const i = Number.isFinite(idx) ? idx : 0;
  const major = MAJOR_HOLD_BASE + i * MAJOR_HOLD_COEFF;
  return { idx: i, major, base: MAJOR_HOLD_BASE, coeff: MAJOR_HOLD_COEFF };
}

export function noteSessionMajorHold(source?: string | null) {
  const pinned = source == null;
  const text = pinned ? PINNED_PASTE : String(source);
  const hasMajor = /let\s+major\s*=\s*10\s*\+\s*\(this\.idx\s*\*\s*2\)/.test(text);
  const beforeSwitch = /let\s+major\s*=\s*10\s*\+\s*\(this\.idx\s*\*\s*2\);[\s\S]*?switch\s*\(\s*targetState\.geometry\s*\)/.test(text);
  const zero = sessionMajor(0);
  const one = sessionMajor(1);
  const five = sessionMajor(5);
  const invented = MAJOR_HOLD_EXTRAS.filter((name) => hasCase(text, name));
  const zeroOk = zero.major === 10;
  const oneOk = one.major === 12;
  const fiveOk = five.major === 20;
  return {
    stage: MAJOR_HOLD_STAGE,
    session: MAJOR_HOLD_SESSION_HASH,
    living: MAJOR_HOLD_LIVING_HASH,
    pinned,
    formula: 'major = 10 + (idx * 2)',
    hasSessionMajor: hasMajor,
    beforeSwitch,
    zero,
    one,
    five,
    inventedCases: invented,
    sessionSwitchUntouched: invented.length === 0,
    pasteRewritten: false,
    secrets: false,
    ok: hasMajor && beforeSwitch && invented.length === 0 && zeroOk && oneOk && fiveOk,
    note: 'Stage 553 holds session major = 10 + (this.idx * 2) before the geometry switch. Feeds all four cases. Paste not rewritten.',
  };
}
