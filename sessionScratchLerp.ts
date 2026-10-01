/** Stage 357 — session lerp contract without a per-frame Vector3 allocation. */
export const SESSION_LERP = 0.05;

export function reuseSessionLerpTarget(
  target: { x: number; y: number; z: number; lerp?: (v: { x: number; y: number; z: number }, a: number) => unknown } | null | undefined,
  x: number,
  y: number,
  z: number,
  alpha = SESSION_LERP,
  scratch?: { x: number; y: number; z: number } | null,
) {
  if (!target) return target;
  const dest = scratch || { x: 0, y: 0, z: 0 };
  dest.x = Number.isFinite(x) ? x : 0;
  dest.y = Number.isFinite(y) ? y : 0;
  dest.z = Number.isFinite(z) ? z : 0;
  const a = Number.isFinite(alpha) ? alpha : SESSION_LERP;
  if (typeof target.lerp === 'function') target.lerp(dest, a);
  else {
    target.x += (dest.x - target.x) * a;
    target.y += (dest.y - target.y) * a;
    target.z += (dest.z - target.z) * a;
  }
  return target;
}
