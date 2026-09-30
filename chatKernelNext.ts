/** Stage 342 compiled next-stage queue. Session switch stays four-case (beec41f1). */
import {
  STAGE as PINNED_STAGE,
  CHAT_KERNEL_SESSION_HASH,
  CHAT_KERNEL_CHAT_GEOMETRIES,
  chatKernelLerpAlpha,
  sanitizeChatKernelScalar,
} from './chatKernelSources';

export const STAGE = 342;
export const CHAT_KERNEL_LIVING_HASH = '7cd81012';

export const CHAT_KERNEL_NEXT_STAGES = [
  {
    stage: 343,
    title: 'authenticated ledger_pulse',
    note: 'Wire chatKernelLedgerEnvelope to Hive WS against live sheet counts. Token stays in secrets.',
  },
  {
    stage: 344,
    title: '19-panel weave sliders',
    note: 'NexusStudio / Stream sliders on the Quine weave bus.',
  },
  {
    stage: 345,
    title: 'TF/shader extras parity',
    note: 'klein / hopf / figure8 / trefoil / mobius remain runtime-only unless chat pastes them.',
  },
] as const;

export function compileChatKernelNextStages() {
  return {
    current: STAGE,
    pinnedSessionStage: PINNED_STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    living: CHAT_KERNEL_LIVING_HASH,
    geometries: [...CHAT_KERNEL_CHAT_GEOMETRIES],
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
