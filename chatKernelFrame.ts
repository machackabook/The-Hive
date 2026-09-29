/**
 * Stage 335 living frame — does not touch the four-case session switch.
 * Session paste hash remains beec41f1.
 */
import {
  applyChatKernelUniforms,
  applyChatKernelTarget,
  stepChatKernelNode,
} from './chatKernel';

export function chatKernelEnergy(step: { x?: number; y?: number; z?: number } | null | undefined): number {
  const x = Number.isFinite(step && step.x) ? (step as { x: number }).x : 0;
  const y = Number.isFinite(step && step.y) ? (step as { y: number }).y : 0;
  const z = Number.isFinite(step && step.z) ? (step as { z: number }).z : 0;
  return Math.sqrt(x * x + y * y + z * z);
}

export function applyChatKernelFrame(
  node: { theta?: number; phi?: number; idx?: number; material?: { uniforms?: Record<string, { value: unknown }> } } | null | undefined,
  t: number,
  state?: { gravityPull?: number; toroidalWeave?: number; blend?: number } | null,
  targetState?: { geometry?: string; blend?: number } | null,
  target?: { x: number; y: number; z: number } | null,
) {
  applyChatKernelUniforms(node && node.material, {
    t,
    gravityPull: state && state.gravityPull,
    toroidalWeave: state && state.toroidalWeave,
    blend: (targetState && targetState.blend) ?? (state && state.blend),
    phi: node && node.phi,
  });
  const stepped = stepChatKernelNode(node, t, state, targetState);
  applyChatKernelTarget(target, stepped);
  (stepped as { energy?: number }).energy = chatKernelEnergy(stepped);
  return stepped;
}
