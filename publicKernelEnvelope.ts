/** Stage 359 — public signed kernel envelope. Token never enters the object. */
export const PUBLIC_ENVELOPE_STAGE = 359;
export const PUBLIC_ENVELOPE_SESSION_HASH = 'beec41f1';
export const PUBLIC_ENVELOPE_LIVING_HASH = '7cd81012';
export const PUBLIC_ENVELOPE_GEOMETRIES = ['infinity', 'hamiltonian', 'triangular', 'torus'] as const;
export const PUBLIC_ENVELOPE_LERP = 0.05;
export const PUBLIC_ENVELOPE_THETA_BASE = 0.01;
export const PUBLIC_ENVELOPE_THETA_IDX = 0.002;
export const PUBLIC_ENVELOPE_PHI_WEAVE = 0.007;

const FORBIDDEN = ['token', 'secret', 'password', 'authorization', 'cookie', 'privatekey', 'gaia_pulse_token'];

export function envelopeHasForbiddenKey(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  for (const key of Object.keys(value as Record<string, unknown>)) {
    if (FORBIDDEN.some((word) => key.toLowerCase().includes(word))) return true;
  }
  return false;
}

/** Public projection of a kernel frame. hmac is reduced to a boolean. */
export function publicKernelEnvelope(input: {
  geometry?: string;
  count?: number;
  hmac?: string;
  gravityPull?: number;
  toroidalWeave?: number;
} = {}) {
  const geometry = (PUBLIC_ENVELOPE_GEOMETRIES as readonly string[]).includes(input.geometry || '')
    ? (input.geometry as string)
    : 'torus';
  const envelope = {
    type: 'gaia:kernel-public' as const,
    stage: PUBLIC_ENVELOPE_STAGE,
    sessionHash: PUBLIC_ENVELOPE_SESSION_HASH,
    livingHash: PUBLIC_ENVELOPE_LIVING_HASH,
    geometries: [...PUBLIC_ENVELOPE_GEOMETRIES],
    geometry,
    uniforms: ['uTime', 'uGravity'] as const,
    thetaRule: '(0.01 + idx * 0.002) * gravityPull',
    thetaBase: PUBLIC_ENVELOPE_THETA_BASE,
    thetaIdx: PUBLIC_ENVELOPE_THETA_IDX,
    lerp: PUBLIC_ENVELOPE_LERP,
    sessionAllocatesVector3: true,
    livingReusesTarget: true,
    phiAdvancedInSession: false,
    phiWeaveLiving: PUBLIC_ENVELOPE_PHI_WEAVE,
    extrasInSession: false,
    count: Number.isFinite(input.count) ? (input.count as number) : 0,
    gravityPull: Number.isFinite(input.gravityPull) ? (input.gravityPull as number) : 1,
    toroidalWeave: Number.isFinite(input.toroidalWeave) ? (input.toroidalWeave as number) : 1,
    hmacPresent: typeof input.hmac === 'string' && input.hmac.length > 0,
    secrets: false,
    tokenInEnvelope: false,
  };
  return envelope;
}

export function assertPublicEnvelope(envelope: Record<string, unknown> | null | undefined) {
  const ok = !!envelope && envelope.secrets === false && envelope.tokenInEnvelope === false && !envelopeHasForbiddenKey(envelope);
  return { ok, stage: PUBLIC_ENVELOPE_STAGE, reason: ok ? 'public' : 'forbidden key or secret flag' };
}
