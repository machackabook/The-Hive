/** Stage 352 living ledger seed + token-free authenticated envelope. Session switch unchanged. */
import { chatKernelPulse, PULSE_SESSION_HASH } from './chatKernelPulse';
import { CHAT_KERNEL_NEXT_STAGES, STAGE as NEXT_STAGE, chatKernelFourGovernors } from './chatKernelNext';

export const LEDGER_STAGE = 352;
export const LEDGER_SESSION_HASH = PULSE_SESSION_HASH;
export const LEDGER_EVENT = 'ledger_pulse';
export const LEDGER_FREEZE_BELOW = 0.12;

export function hasLedgerAuthPresence(extras?: { authenticated?: boolean; tokenPresent?: boolean } | null) {
  return !!(extras && (extras.authenticated || extras.tokenPresent));
}

export function compareLedgerSheetCount(live?: number | null, expected?: number | null) {
  const a = Number.isFinite(live as number) ? (live as number) : null;
  const b = Number.isFinite(expected as number) ? (expected as number) : null;
  return {
    live: a,
    expected: b,
    match: a !== null && b !== null && a === b,
  };
}

export function chatKernelLedgerSeed(
  step: { x?: number; y?: number; z?: number; energy?: number; geometry?: string } | null | undefined,
  extras?: {
    t?: number;
    idx?: number;
    geometry?: string;
    sheetCount?: number;
    expectedSheetCount?: number;
    authenticated?: boolean;
    tokenPresent?: boolean;
  } | null,
) {
  const pulse = chatKernelPulse(step, extras);
  const sheetCount = extras && Number.isFinite(extras.sheetCount) ? extras.sheetCount : null;
  const sheets = compareLedgerSheetCount(sheetCount, extras && extras.expectedSheetCount);
  const authenticated = hasLedgerAuthPresence(extras);
  const energy = Number.isFinite(pulse.energy) ? pulse.energy : 0;
  const frozen = energy < LEDGER_FREEZE_BELOW;
  return {
    ...pulse,
    stage: LEDGER_STAGE,
    event: LEDGER_EVENT,
    governors: chatKernelFourGovernors(),
    sheetCount,
    sheetMatch: sheets.match,
    authenticated,
    frozen,
    ready: authenticated && !frozen && Number.isFinite(pulse.energy) && (sheets.expected === null || sheets.match),
  };
}

/** Public WS frame. Never copies token / email / cidr / plus-code fields. */
export function chatKernelLedgerEnvelope(
  seed: ReturnType<typeof chatKernelLedgerSeed> | null | undefined,
) {
  const src = seed || chatKernelLedgerSeed(null, null);
  const next = CHAT_KERNEL_NEXT_STAGES && CHAT_KERNEL_NEXT_STAGES[0] ? CHAT_KERNEL_NEXT_STAGES[0].stage : 353;
  return {
    event: LEDGER_EVENT,
    stage: LEDGER_STAGE,
    session: LEDGER_SESSION_HASH,
    governors: src.governors || chatKernelFourGovernors(),
    energy: Number.isFinite(src.energy) ? src.energy : 0,
    frozen: !!src.frozen,
    geometry: src.geometry || 'torus',
    t: Number.isFinite(src.t) ? src.t : 0,
    idx: Number.isFinite(src.idx) ? src.idx : 0,
    sheetCount: Number.isFinite(src.sheetCount as number) ? src.sheetCount : null,
    sheetMatch: !!src.sheetMatch,
    authenticated: !!src.authenticated,
    ready: !!src.ready,
    tokenInEnvelope: false,
    next,
    compiled: NEXT_STAGE,
  };
}

export function wireChatKernelLedgerPulse(
  step: Parameters<typeof chatKernelLedgerSeed>[0],
  extras: Parameters<typeof chatKernelLedgerSeed>[1],
) {
  return chatKernelLedgerEnvelope(chatKernelLedgerSeed(step, extras));
}
