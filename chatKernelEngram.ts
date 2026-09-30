/** Stage 346 compact Drive engram seed. No secrets, no tokens, no raw env. */
import { STAGE, CHAT_KERNEL_SESSION_HASH, chatKernelEnergy, shouldFreezeChatKernel } from './chatKernelSources';
import { CHAT_KERNEL_NEXT_STAGES } from './chatKernelNext';

export const ENGRAM_FOLDER = 'CRYPTIC-HEARTBEAT-NEXUS-ROOT';
export const ENGRAM_EVENT = 'drive_engram';

export function chatKernelEngramSeed(state?: {
  gravityPull?: number;
  toroidalWeave?: number;
  geometry?: string;
  sheetCount?: number | null;
  authenticated?: boolean;
} | null) {
  const src = state || {};
  const energy = chatKernelEnergy(src.gravityPull, src.toroidalWeave);
  const next = CHAT_KERNEL_NEXT_STAGES[0] ? CHAT_KERNEL_NEXT_STAGES[0].stage : 347;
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
