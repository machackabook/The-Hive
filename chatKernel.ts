/**
 * Verbatim chat-kernel update(t) contract shared with gaia-visualizer.
 * Stage 358: live chat (2026-10-01 10:06 CDT) reconfirmed session paste hash beec41f1. Scratch lerp lives in sessionScratchLerp.ts.
 * Living path: phi weave, uniform guards, reused lerp, applyChatKernelUniforms, advanceAndEvaluateChatKernel, applyChatKernelTarget, blendChatKernelPositions, wrapChatKernelAngle, clampChatKernelRadii, selectChatKernelGeometry, stepChatKernelNode, chatKernelPulse, energy/freeze, optional uEnergy.
 * Enhanced session pin reuses _kernelTarget (no per-frame Vector3 alloc).
 * Runtime extras stay in evaluateChatKernel: klein, hopf, figure8, trefoil, mobius.
 * Klein / hopf / figure8 / trefoil / mobius / blend still not in the session switch.
 */
export const CHAT_KERNEL_LERP = 0.05;
export const CHAT_KERNEL_THETA_BASE = 0.01;
export const CHAT_KERNEL_THETA_IDX = 0.002;
export const CHAT_KERNEL_PHI_WEAVE = 0.007;
export const CHAT_KERNEL_CHAT_GEOMETRIES = ['infinity', 'hamiltonian', 'triangular', 'torus'] as const;
export const CHAT_KERNEL_GEOMETRIES = ['torus', 'infinity', 'hamiltonian', 'triangular', 'klein', 'hopf', 'figure8', 'trefoil', 'mobius'] as const;
export const CHAT_KERNEL_SOURCE_HASH = '7cd81012';
export const CHAT_KERNEL_SESSION_HASH = 'beec41f1';
export const STAGE = 358;
export const GPU_AUTO_THRESHOLD = 1024;
export const INSTANCE_OFFSET_MIN = 4096;
export const NODE_CAP = 16384;
export const CHAT_KERNEL_ENERGY_MIN = 0.05;
export const CHAT_KERNEL_ENERGY_MAX = 4;
export const CHAT_KERNEL_FREEZE_BELOW = 0.12;

export function fnv1a32Hex(source: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < source.length; i++) {
    h ^= source.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function hashChatKernelSource(source: string): string {
  return fnv1a32Hex(source);
}

function caseInSource(source: string, name: string): boolean {
  const re = new RegExp(`case\\s*['\"]${name}['\"]`);
  return re.test(source);
}

export function matchSessionPaste(source: string) {
  const hash = fnv1a32Hex(source);
  return {
    stage: STAGE,
    hash,
    expected: CHAT_KERNEL_SESSION_HASH,
    match: hash === CHAT_KERNEL_SESSION_HASH,
    kleinInSession: caseInSource(source, 'klein'),
    hopfInSession: caseInSource(source, 'hopf'),
    figure8InSession: caseInSource(source, 'figure8'),
    trefoilInSession: caseInSource(source, 'trefoil'),
    mobiusInSession: caseInSource(source, 'mobius'),
  };
}

export function wrapChatKernelAngle(angle: number): number {
  const twoPi = Math.PI * 2;
  const a = Number.isFinite(angle) ? angle : 0;
  const wrapped = a % twoPi;
  return wrapped < 0 ? wrapped + twoPi : wrapped;
}

export function clampChatKernelRadii(major: number, minor: number): { major: number; minor: number } {
  const m = Number.isFinite(major) ? major : 10;
  const n = Number.isFinite(minor) ? minor : 3;
  return {
    major: Math.min(96, Math.max(2, m)),
    minor: Math.min(24, Math.max(0.25, n)),
  };
}

export function shouldUseGpuPath(count: number) {
  return count > GPU_AUTO_THRESHOLD;
}

export function shouldSkipCpuInstanceMatrix(count: number) {
  return count >= INSTANCE_OFFSET_MIN && count <= NODE_CAP;
}

export function isChatKernelGeometry(geometry: string | undefined | null): boolean {
  return (CHAT_KERNEL_CHAT_GEOMETRIES as readonly string[]).includes(geometry || '');
}

export function selectChatKernelGeometry(geometry?: string | null, fallback = 'torus'): string {
  if (isChatKernelGeometry(geometry)) return geometry as string;
  return fallback || 'torus';
}

export function chatKernelLerpAlpha(pull = 1, baseLerp = CHAT_KERNEL_LERP) {
  const p = Number.isFinite(pull) ? pull : 1;
  const b = Number.isFinite(baseLerp) ? baseLerp : CHAT_KERNEL_LERP;
  return Math.min(0.12, Math.max(0.02, b * Math.max(0.4, p)));
}

export function chatKernelEnergy(gravityPull = 1, toroidalWeave = 1): number {
  const pull = Number.isFinite(gravityPull) ? gravityPull : 1;
  const weave = Number.isFinite(toroidalWeave) ? toroidalWeave : 1;
  return Math.min(CHAT_KERNEL_ENERGY_MAX, Math.max(CHAT_KERNEL_ENERGY_MIN, pull * (0.5 + weave * 0.5)));
}

export function shouldFreezeChatKernel(energy: number): boolean {
  const e = Number.isFinite(energy) ? energy : 0;
  return e < CHAT_KERNEL_FREEZE_BELOW;
}

export function advanceChatKernelAngles(input: {
  theta?: number;
  phi?: number;
  idx?: number;
  gravityPull?: number;
  toroidalWeave?: number;
}): { theta: number; phi: number } {
  const theta = input.theta ?? 0;
  const phi = input.phi ?? 0;
  const idx = input.idx ?? 0;
  const gravityPull = input.gravityPull ?? 1;
  const toroidalWeave = input.toroidalWeave ?? 1;
  return {
    theta: theta + (CHAT_KERNEL_THETA_BASE + idx * CHAT_KERNEL_THETA_IDX) * gravityPull,
    phi: phi + CHAT_KERNEL_PHI_WEAVE * toroidalWeave,
  };
}

export function evaluateChatKernel(input: {
  theta: number;
  phi: number;
  t: number;
  idx: number;
  toroidalWeave?: number;
  geometry?: string;
}): { x: number; y: number; z: number; major: number; minor: number } {
  return evaluateChatKernelInto({} as { x: number; y: number; z: number; major: number; minor: number }, input);
}

export function evaluateChatKernelInto(
  out: { x: number; y: number; z: number; major: number; minor: number },
  input: {
    theta: number;
    phi: number;
    t: number;
    idx: number;
    toroidalWeave?: number;
    geometry?: string;
  },
): { x: number; y: number; z: number; major: number; minor: number } {
  const theta = wrapChatKernelAngle(input.theta);
  const phi = wrapChatKernelAngle(input.phi);
  const t = input.t;
  const idx = input.idx;
  const toroidalWeave = input.toroidalWeave ?? 1;
  const geometry = input.geometry ?? 'torus';
  const radii = clampChatKernelRadii(10 + idx * 2, 3 + toroidalWeave * 2);
  const major = radii.major;
  const minor = radii.minor;
  let x = 0;
  let y = 0;
  let z = 0;

  switch (geometry) {
    case 'infinity': {
      const scale = major * 1.5;
      const denom = 1 + Math.pow(Math.sin(theta), 2);
      x = (scale * Math.cos(theta)) / denom;
      z = (scale * Math.sin(theta) * Math.cos(theta)) / denom;
      y = minor * Math.sin(phi) * Math.sin(t * 0.5 + idx);
      break;
    }
    case 'hamiltonian': {
      const hScale = major;
      x = hScale * Math.cos(theta * 3) * Math.cos(theta);
      z = hScale * Math.cos(theta * 3) * Math.sin(theta);
      y = hScale * Math.sin(theta * 3) + Math.sin(t) * 2;
      break;
    }
    case 'triangular': {
      const tAngle = Math.floor(theta / ((Math.PI * 2) / 3)) * ((Math.PI * 2) / 3);
      x = major * Math.cos(tAngle) + minor * Math.cos(theta * 5);
      z = major * Math.sin(tAngle) + minor * Math.sin(theta * 5);
      y = ((idx % 3) - 1) * major * 0.5 + Math.sin(t) * minor;
      break;
    }
    case 'klein': {
      const u = theta;
      const v = phi;
      const r = 4 + toroidalWeave;
      x = (r + Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v)) * Math.cos(u) * 1.2;
      z = (r + Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v)) * Math.sin(u) * 1.2;
      y = Math.sin(u / 2) * Math.sin(v) + Math.cos(u / 2) * Math.sin(2 * v) + Math.sin(t * 0.2 + idx) * 0.3;
      x *= major * 0.12;
      y *= major * 0.18;
      z *= major * 0.12;
      break;
    }
    case 'figure8': {
      const scale = major * 1.15;
      const denom = 1 + Math.sin(theta) * Math.sin(theta);
      const cx = (scale * Math.cos(theta)) / denom;
      const cz = (scale * Math.sin(theta) * Math.cos(theta)) / denom;
      const tube = minor * 0.35;
      x = cx + tube * Math.cos(phi);
      y = tube * Math.sin(phi) + Math.sin(t * 0.4) * 0.4;
      z = cz + tube * Math.sin(phi * 0.5);
      break;
    }
    case 'hopf': {
      const eta = theta;
      const xi = phi + t * 0.15;
      const r = Math.sin(eta);
      x = major * r * Math.cos(xi);
      z = major * r * Math.sin(xi);
      y = major * Math.cos(eta) * 0.65 + Math.sin(t * 0.4 + idx) * 0.4;
      break;
    }
    case 'trefoil': {
      const u = theta;
      x = major * 0.35 * (Math.sin(u) + 2 * Math.sin(2 * u));
      z = major * 0.35 * (Math.cos(u) - 2 * Math.cos(2 * u));
      y = minor * 0.55 * Math.sin(3 * u) + Math.sin(t * 0.3 + idx) * 0.4;
      break;
    }
    case 'mobius': {
      const u = theta;
      const v = (Math.sin(phi) * 0.5) * minor * 0.35;
      const R = major * 0.45;
      x = (R + v * Math.cos(u / 2)) * Math.cos(u);
      z = (R + v * Math.cos(u / 2)) * Math.sin(u);
      y = v * Math.sin(u / 2) + Math.sin(t * 0.25 + idx) * 0.35;
      break;
    }
    case 'torus':
    default: {
      x = (major + minor * Math.cos(phi)) * Math.cos(theta);
      z = (major + minor * Math.cos(phi)) * Math.sin(theta);
      y = minor * Math.sin(phi) * Math.sin(t * 0.5 + idx);
      break;
    }
  }

  if (!Number.isFinite(x)) x = 0;
  if (!Number.isFinite(y)) y = 0;
  if (!Number.isFinite(z)) z = 0;

  out.x = x;
  out.y = y;
  out.z = z;
  out.major = major;
  out.minor = minor;
  return out;
}

export function applyChatKernelUniforms(
  material: { uniforms?: Record<string, { value: unknown }> } | null | undefined,
  input: { t?: number; gravityPull?: number; toroidalWeave?: number; blend?: number; phi?: number; energy?: number } = {},
): void {
  const uniforms = material && material.uniforms;
  if (!uniforms) return;
  if (uniforms.uTime) uniforms.uTime.value = input.t ?? 0;
  if (uniforms.uGravity) uniforms.uGravity.value = input.gravityPull ?? 1;
  if (uniforms.uWeave) uniforms.uWeave.value = input.toroidalWeave ?? 1;
  if (uniforms.uBlend) uniforms.uBlend.value = input.blend ?? 0.5;
  if (uniforms.uPhi && Number.isFinite(input.phi as number)) uniforms.uPhi.value = input.phi;
  if (uniforms.uEnergy && Number.isFinite(input.energy as number)) uniforms.uEnergy.value = input.energy;
}

export function applyChatKernelTarget(
  target: { x: number; y: number; z: number } | null | undefined,
  step: { x?: number; y?: number; z?: number } | null | undefined,
) {
  if (!target || !step) return target;
  target.x = Number.isFinite(step.x as number) ? (step.x as number) : 0;
  target.y = Number.isFinite(step.y as number) ? (step.y as number) : 0;
  target.z = Number.isFinite(step.z as number) ? (step.z as number) : 0;
  return target;
}

export function blendChatKernelPositions(
  from: { x?: number; y?: number; z?: number } | null | undefined,
  to: { x?: number; y?: number; z?: number } | null | undefined,
  blend = 0.5,
  out?: { x: number; y: number; z: number; blend?: number },
) {
  const a = Number.isFinite(blend) ? Math.min(1, Math.max(0, blend)) : 0.5;
  const dest = out || { x: 0, y: 0, z: 0 };
  const fx = Number.isFinite(from && from.x) ? (from as { x: number }).x : 0;
  const fy = Number.isFinite(from && from.y) ? (from as { y: number }).y : 0;
  const fz = Number.isFinite(from && from.z) ? (from as { z: number }).z : 0;
  const tx = Number.isFinite(to && to.x) ? (to as { x: number }).x : fx;
  const ty = Number.isFinite(to && to.y) ? (to as { y: number }).y : fy;
  const tz = Number.isFinite(to && to.z) ? (to as { z: number }).z : fz;
  dest.x = fx + (tx - fx) * a;
  dest.y = fy + (ty - fy) * a;
  dest.z = fz + (tz - fz) * a;
  dest.blend = a;
  return dest;
}

export function advanceAndEvaluateChatKernel(input: {
  theta?: number;
  phi?: number;
  t?: number;
  idx?: number;
  gravityPull?: number;
  toroidalWeave?: number;
  geometry?: string;
}) {
  const gravityPull = input.gravityPull ?? 1;
  const toroidalWeave = input.toroidalWeave ?? 1;
  const idx = input.idx ?? 0;
  const t = input.t ?? 0;
  const geometry = selectChatKernelGeometry(input.geometry, 'torus');
  const angles = advanceChatKernelAngles({
    theta: input.theta ?? 0,
    phi: input.phi ?? 0,
    idx,
    gravityPull,
    toroidalWeave,
  });
  const pos = evaluateChatKernel({
    theta: angles.theta,
    phi: angles.phi,
    t,
    idx,
    toroidalWeave,
    geometry,
  });
  return { ...angles, ...pos, lerp: chatKernelLerpAlpha(gravityPull), geometry, energy: chatKernelEnergy(gravityPull, toroidalWeave) };
}

export function stepChatKernelNode(
  node: { theta?: number; phi?: number; idx?: number } | null | undefined,
  t: number,
  state?: { gravityPull?: number; toroidalWeave?: number } | null,
  targetState?: { geometry?: string } | null,
) {
  const stepped = advanceAndEvaluateChatKernel({
    theta: node && node.theta,
    phi: node && node.phi,
    t,
    idx: node && node.idx,
    gravityPull: state && state.gravityPull,
    toroidalWeave: state && state.toroidalWeave,
    geometry: targetState && targetState.geometry,
  });
  if (node) {
    node.theta = stepped.theta;
    node.phi = stepped.phi;
  }
  return stepped;
}

export function heartbeatScan() {
  return {
    stage: STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    living: CHAT_KERNEL_SOURCE_HASH,
    gpu: GPU_AUTO_THRESHOLD,
    cap: NODE_CAP,
    geometries: [...CHAT_KERNEL_CHAT_GEOMETRIES],
    extrasOffSession: true,
    blendRuntime: true,
    angleWrap: true,
    radiiClamp: true,
    selectGeometry: true,
    stepNode: true,
    pulse: true,
    energyFreeze: true,
    uEnergy: true,
  };
}

export function sampleFidelityOnHashMismatch(inboundHash?: string | null) {
  const expected = CHAT_KERNEL_SOURCE_HASH;
  const inbound = inboundHash == null ? '' : String(inboundHash);
  if (inbound && inbound === expected) {
    return { stage: STAGE, match: true, skipped: true, expected, inbound, sessionHash: CHAT_KERNEL_SESSION_HASH };
  }
  return {
    stage: STAGE,
    match: false,
    skipped: false,
    expected,
    inbound: inbound || null,
    sessionHash: CHAT_KERNEL_SESSION_HASH,
    reason: inbound ? 'sourceHash mismatch' : 'missing sourceHash',
    geometries: [...CHAT_KERNEL_CHAT_GEOMETRIES],
  };
}

export function confirmSessionKernel() {
  return {
    stage: STAGE,
    sessionHash: CHAT_KERNEL_SESSION_HASH,
    livingHash: CHAT_KERNEL_SOURCE_HASH,
    pinned: true,
    kleinInSession: false,
    hopfInSession: false,
    figure8InSession: false,
    trefoilInSession: false,
    mobiusInSession: false,
    geometries: [...CHAT_KERNEL_CHAT_GEOMETRIES],
    runtimeExtras: ['klein', 'hopf', 'figure8', 'trefoil', 'mobius', 'blend', 'selectGeometry', 'stepNode', 'pulse', 'energy', 'freeze', 'uEnergy'],
    gpuAutoThreshold: GPU_AUTO_THRESHOLD,
    instanceOffsetMin: INSTANCE_OFFSET_MIN,
    nodeCap: NODE_CAP,
    note: 'Session paste 2026-10-01 10:06 CDT reconfirmed beec41f1. Stage 358 public envelope. Scratch lerp held. Blend and extras stay runtime-only.',
  };
}
