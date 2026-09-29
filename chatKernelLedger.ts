/** Stage 338 living ledger seed + token-free envelope. Session switch unchanged. */
import { chatKernelPulse, PULSE_SESSION_HASH } from './chatKernelPulse';

export const LEDGER_STAGE = 338;
export const LEDGER_SESSION_HASH = PULSE_SESSION_HASH;
export const LEDGER_EVENT = 'ledger_pulse';

export function chatKernelLedgerSeed(
  step: { x?: number; y?: number; z?: number; energy?: number; geometry?: string } | null | undefined,
  extras?: { t?: number; idx?: number; geometry?: string; sheetCount?: number; authenticated?: boolean } | null,
) {
  const pulse = chatKernelPulse(step, extras);
  const sheetCount = extras && Number.isFinite(extras.sheetCount) ? extras.sheetCount : null;
  const authenticated = !!(extras && extras.authenticated);
  return {
    ...pulse,
    stage: LEDGER_STAGE,
    event: LEDGER_EVENT,
    sheetCount,
    authenticated,
    ready: authenticated && Number.isFinite(pulse.energy),
  };
}

/** Public WS frame. Never copies token / email / cidr / plus-code fields. */
export function chatKernelLedgerEnvelope(
  seed: ReturnType<typeof chatKernelLedgerSeed> | null | undefined,
) {
  const src = seed || chatKernelLedgerSeed(null, null);
  return {
    event: LEDGER_EVENT,
    stage: LEDGER_STAGE,
    session: LEDGER_SESSION_HASH,
    energy: Number.isFinite(src.energy) ? src.energy : 0,
    geometry: src.geometry || 'torus',
    t: Number.isFinite(src.t) ? src.t : 0,
    idx: Number.isFinite(src.idx) ? src.idx : 0,
    sheetCount: Number.isFinite(src.sheetCount as number) ? src.sheetCount : null,
    authenticated: !!src.authenticated,
    ready: !!src.ready,
  };
}
