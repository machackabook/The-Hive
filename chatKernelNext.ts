/** Stage 351 compiled next-stage queue. Session switch stays four-case (beec41f1). */
import {
  STAGE as PINNED_STAGE,
  CHAT_KERNEL_SESSION_HASH,
  CHAT_KERNEL_CHAT_GEOMETRIES,
  chatKernelLerpAlpha,
  sanitizeChatKernelScalar,
} from './chatKernelSources';

export const STAGE = 351;
export const CHAT_KERNEL_LIVING_HASH = '7cd81012';
export const CHAT_KERNEL_PANEL_COUNT = 19;
export const CHAT_KERNEL_HUD_BUS = 'quine-weave';
export const CHAT_KERNEL_PUBLIC_BAND = 'hamiltoniansingularity.ai';
export const CHAT_KERNEL_PUBLIC_BAND_READY = true;
export const CHAT_KERNEL_RUNTIME_EXTRAS = ['klein', 'hopf', 'figure8', 'trefoil', 'mobius'] as const;

export const CHAT_KERNEL_NEXT_STAGES = [
  {
    stage: 352,
    title: 'HeartbeatScan 4-gov + ledger_pulse',
    note: 'HeartbeatScan on HTTP mutation + WS + authenticated ledger_pulse. Token stays in secrets only.',
  },
  {
    stage: 14,
    title: 'memory engrams Drive folder',
    note: 'Memory engrams into Drive folder CRYPTIC-HEARTBEAT-NEXUS-ROOT (no secrets).',
  },
] as const;

export function chatKernelExtrasParity() {
  return {
    stage: STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    extras: [...CHAT_KERNEL_RUNTIME_EXTRAS],
    vector3HotPath: false,
    inSessionSwitch: false,
  };
}

export function chatKernelWeaveSliders(toroidalWeave = 1, gravityPull = 1) {
  const weave = sanitizeChatKernelScalar(toroidalWeave, 1);
  const pull = sanitizeChatKernelScalar(gravityPull, 1);
  const panels = [];
  for (let i = 0; i < CHAT_KERNEL_PANEL_COUNT; i++) {
    const lane = i % 4;
    const value = Math.min(2, Math.max(0, weave * (0.55 + lane * 0.12) * Math.max(0.4, pull)));
    panels.push({
      panel: i + 1,
      lane,
      geometry: CHAT_KERNEL_CHAT_GEOMETRIES[lane],
      value,
    });
  }
  return {
    stage: STAGE,
    count: CHAT_KERNEL_PANEL_COUNT,
    weave,
    pull,
    panels,
  };
}

export function chatKernelHudCatalogBind(toroidalWeave = 1, gravityPull = 1) {
  const sliders = chatKernelWeaveSliders(toroidalWeave, gravityPull);
  return {
    stage: STAGE,
    bus: CHAT_KERNEL_HUD_BUS,
    band: CHAT_KERNEL_PUBLIC_BAND,
    bandReady: CHAT_KERNEL_PUBLIC_BAND_READY,
    publicBand: CHAT_KERNEL_PUBLIC_BAND,
    session: CHAT_KERNEL_SESSION_HASH,
    living: CHAT_KERNEL_LIVING_HASH,
    sessionSwitchUntouched: true,
    catalog: sliders.panels.map((panel) => ({
      id: 'hud-' + panel.panel,
      label: panel.geometry + ' lane ' + panel.lane,
      min: 0,
      max: 2,
      step: 0.01,
      value: panel.value,
      geometry: panel.geometry,
      lane: panel.lane,
    })),
    count: CHAT_KERNEL_PANEL_COUNT,
  };
}

export function chatKernelHeartbeatMutation(scan?: { frozen?: boolean; energy?: number } | null) {
  const src = scan || {};
  return {
    event: 'heartbeat_mutation' as const,
    stage: STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    living: CHAT_KERNEL_LIVING_HASH,
    http: true,
    ws: true,
    geometries: [...CHAT_KERNEL_CHAT_GEOMETRIES],
    extrasOffSession: true,
    frozen: !!src.frozen,
    energy: Number.isFinite(src.energy) ? (src.energy as number) : null,
    next: CHAT_KERNEL_NEXT_STAGES[0] ? CHAT_KERNEL_NEXT_STAGES[0].stage : 352,
  };
}

export function compileChatKernelNextStages() {
  return {
    current: STAGE,
    pinnedSessionStage: PINNED_STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    living: CHAT_KERNEL_LIVING_HASH,
    geometries: [...CHAT_KERNEL_CHAT_GEOMETRIES],
    extras: chatKernelExtrasParity(),
    sliders: chatKernelWeaveSliders(),
    hud: chatKernelHudCatalogBind(),
    heartbeat: chatKernelHeartbeatMutation(),
    next: CHAT_KERNEL_NEXT_STAGES.map((row) => ({ ...row })),
  };
}

export function pairBlendChatKernelGeometries(
  from: { x?: number; y?: number; z?: number } | null | undefined,
  to: { x?: number; y?: number; z?: number } | null | undefined,
  blend = 0.5,
  out?: { x: number; y: number; z: number; blend: number; pair: true },
) {
  const a = Math.min(1, Math.max(0, sanitizeChatKernelScalar(blend, 0.5)));
  const dest = out || { x: 0, y: 0, z: 0, blend: a, pair: true as const };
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
  dest.pair = true;
  return dest;
}

export function chatKernelPairLerp(pull = 1) {
  return chatKernelLerpAlpha(pull, 0.05);
}
