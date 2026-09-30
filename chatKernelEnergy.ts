/** Stage 340 energy field. Session four-case switch stays off this module. */
export const ENERGY_STAGE = 340;
export const CHAT_KERNEL_ENERGY_MIN = 0.05;
export const CHAT_KERNEL_ENERGY_MAX = 4;
export const CHAT_KERNEL_FREEZE_BELOW = 0.12;

export function chatKernelEnergy(gravityPull = 1, toroidalWeave = 1): number {
  const pull = Number.isFinite(gravityPull) ? gravityPull : 1;
  const weave = Number.isFinite(toroidalWeave) ? toroidalWeave : 1;
  return Math.min(CHAT_KERNEL_ENERGY_MAX, Math.max(CHAT_KERNEL_ENERGY_MIN, pull * (0.5 + weave * 0.5)));
}

export function shouldFreezeChatKernel(energy: number): boolean {
  const e = Number.isFinite(energy) ? energy : 0;
  return e < CHAT_KERNEL_FREEZE_BELOW;
}
