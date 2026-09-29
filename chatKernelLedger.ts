/** Stage 337 living ledger seed. Session switch unchanged. */
import { chatKernelPulse, PULSE_SESSION_HASH } from './chatKernelPulse';

export const LEDGER_STAGE = 337;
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
