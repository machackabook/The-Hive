/** Stage 336 living ledger pulse seed. Session switch unchanged. */
import { chatKernelEnergy } from './chatKernelEnergy';

export const PULSE_STAGE = 336;
export const PULSE_SESSION_HASH = 'beec41f1';

export function chatKernelPulse(
  step: { x?: number; y?: number; z?: number; energy?: number; geometry?: string } | null | undefined,
  extras?: { t?: number; idx?: number; geometry?: string } | null,
) {
  const energy = Number.isFinite(step && step.energy)
    ? (step as { energy: number }).energy
    : chatKernelEnergy(step);
  return {
    stage: PULSE_STAGE,
    session: PULSE_SESSION_HASH,
    energy: Number.isFinite(energy) ? energy : 0,
    geometry: (extras && extras.geometry) || (step && step.geometry) || 'torus',
    t: extras && Number.isFinite(extras.t) ? extras.t : 0,
    idx: extras && Number.isFinite(extras.idx) ? extras.idx : 0,
  };
}
