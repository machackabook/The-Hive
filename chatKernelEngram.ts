/** Stage 347 Drive engram write-through. No secrets, no tokens, no raw env. */
import { STAGE, CHAT_KERNEL_SESSION_HASH, chatKernelEnergy, shouldFreezeChatKernel } from './chatKernelSources';
import { CHAT_KERNEL_NEXT_STAGES } from './chatKernelNext';

export const ENGRAM_FOLDER = 'CRYPTIC-HEARTBEAT-NEXUS-ROOT';
export const ENGRAM_EVENT = 'drive_engram';
export const ENGRAM_WRITE_EVENT = 'drive_engram_write';

export function chatKernelEngramSeed(state?: {
  gravityPull?: number;
  toroidalWeave?: number;
  geometry?: string;
  sheetCount?: number | null;
  authenticated?: boolean;
} | null) {
  const src = state || {};
  const energy = chatKernelEnergy(src.gravityPull, src.toroidalWeave);
  const next = CHAT_KERNEL_NEXT_STAGES[0] ? CHAT_KERNEL_NEXT_STAGES[0].stage : 348;
  return {
    event: ENGRAM_EVENT,
    folder: ENGRAM_FOLDER,
    stage: STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    geometry: src.geometry || 'torus',
    energy,
    frozen: shouldFreezeChatKernel(energy),
    sheetCount: Number.isFinite(src.sheetCount as number) ? src.sheetCount : null,
    authenticated: !!src.authenticated,
    secrets: false,
    next,
  };
}

export function chatKernelEngramWriteThrough(state?: {
  gravityPull?: number;
  toroidalWeave?: number;
  geometry?: string;
  sheetCount?: number | null;
  authenticated?: boolean;
} | null) {
  const seed = chatKernelEngramSeed(state);
  const stamp = '2026-09-30T19:06:00Z';
  const path = ENGRAM_FOLDER + '/engrams/stage-' + seed.stage + '-' + seed.session + '.json';
  return {
    event: ENGRAM_WRITE_EVENT,
    folder: ENGRAM_FOLDER,
    path,
    method: 'create_or_update',
    secrets: false,
    payload: {
      ...seed,
      writtenAt: stamp,
      writeThrough: true,
    },
  };
}
