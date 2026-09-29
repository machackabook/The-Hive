/** Stage 335 living energy. Session switch unchanged. */
export function chatKernelEnergy(step: { x?: number; y?: number; z?: number } | null | undefined): number {
  const x = Number.isFinite(step && step.x) ? (step as { x: number }).x : 0;
  const y = Number.isFinite(step && step.y) ? (step as { y: number }).y : 0;
  const z = Number.isFinite(step && step.z) ? (step as { z: number }).z : 0;
  return Math.sqrt(x * x + y * y + z * z);
}

export function attachChatKernelEnergy<T extends { x?: number; y?: number; z?: number }>(step: T): T & { energy: number } {
  (step as T & { energy: number }).energy = chatKernelEnergy(step);
  return step as T & { energy: number };
}
