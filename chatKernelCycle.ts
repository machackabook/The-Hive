/** Stage 338 living cycler. Session switch unchanged. Walks only four chat geometries. */
export const CYCLE_STAGE = 338;
export const CHAT_KERNEL_CHAT_GEOMETRIES = ['infinity', 'hamiltonian', 'triangular', 'torus'] as const;
export type ChatKernelChatGeometry = (typeof CHAT_KERNEL_CHAT_GEOMETRIES)[number];

export function cycleChatKernelGeometry(
  current?: string | null,
  direction: 1 | -1 = 1,
): ChatKernelChatGeometry {
  const list = CHAT_KERNEL_CHAT_GEOMETRIES;
  const idx = list.indexOf(current as ChatKernelChatGeometry);
  const start = idx >= 0 ? idx : list.indexOf('torus');
  const next = (start + direction + list.length) % list.length;
  return list[next];
}
