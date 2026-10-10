/** Pinned session paste. Stage 560. Connecting chat 2026-10-09 20:08 CDT. Raw four-case paste hash beec41f1. */
export const STAGE = 560;
export const CHAT_KERNEL_SESSION_HASH = 'beec41f1';
export const CHAT_KERNEL_CHAT_GEOMETRIES = ['infinity', 'hamiltonian', 'triangular', 'torus'] as const;
export const INSTANCE_OFFSET_MIN = 4096;
export const NODE_CAP = 16384;
export const CHAT_KERNEL_ENERGY_MIN = 0.05;
export const CHAT_KERNEL_ENERGY_MAX = 4;
export const CHAT_KERNEL_FREEZE_BELOW = 0.12;
export const CHAT_KERNEL_ENGRAM_FOLDER = 'CRYPTIC-HEARTBEAT-NEXUS-ROOT';
export const CHAT_KERNEL_SESSION_SOURCE = `update(t) {
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uGravity.value = state.gravityPull;

    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    
    let x, y, z;
    let major = 10 + (this.idx * 2);
    let minor = 3 + (state.toroidalWeave * 2);

    // Evaluate the target geometric state assigned by the LLM
    switch(targetState.geometry) {
        case 'infinity':
            // Lemniscate of Bernoulli mathematical mapping
            const scale = major * 1.5;
            const denom = 1 + Math.pow(Math.sin(this.theta), 2);
            x = (scale * Math.cos(this.theta)) / denom;
            z = (scale * Math.sin(this.theta) * Math.cos(this.theta)) / denom;
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
            
        case 'hamiltonian':
            // Parametric mapping favoring vertex traversal over a spherical grid
            const hScale = major;
            x = hScale * Math.cos(this.theta * 3) * Math.cos(this.theta);
            z = hScale * Math.cos(this.theta * 3) * Math.sin(this.theta);
            y = hScale * Math.sin(this.theta * 3) + (Math.sin(t) * 2);
            break;
            
        case 'triangular':
            // Modulo-based snapping to form a 3D tetrahedron/triangular lattice
            const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));
            x = major * Math.cos(tAngle) + minor * Math.cos(this.theta * 5);
            z = major * Math.sin(tAngle) + minor * Math.sin(this.theta * 5);
            y = (this.idx % 3 - 1) * major * 0.5 + Math.sin(t) * minor;
            break;

        case 'torus':
        default:
            // Standard Toroidal Math
            x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
            z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
    }

    // Smoothly interpolate current position to the new geometric state target
    this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05);
}`;

export function isChatKernelGeometry(geometry: string | undefined | null): boolean {
  return (CHAT_KERNEL_CHAT_GEOMETRIES as readonly string[]).includes(geometry || '');
}

function wrapAngle(angle: number): number {
  const twoPi = Math.PI * 2;
  const a = Number.isFinite(angle) ? angle : 0;
  const wrapped = a % twoPi;
  return wrapped < 0 ? wrapped + twoPi : wrapped;
}

function clampRadii(major: number, minor: number): { major: number; minor: number } {
  const m = Number.isFinite(major) ? major : 10;
  const n = Number.isFinite(minor) ? minor : 3;
  return {
    major: Math.min(96, Math.max(2, m)),
    minor: Math.min(24, Math.max(0.25, n)),
  };
}

export function sanitizeChatKernelScalar(value: unknown, fallback = 1): number {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function chatKernelLerpAlpha(pull = 1, baseLerp = 0.05): number {
  const p = Number.isFinite(pull) ? pull : 1;
  const b = Number.isFinite(baseLerp) ? baseLerp : 0.05;
  return Math.min(0.12, Math.max(0.02, b * Math.max(0.4, p)));
}

export function chatKernelEnergy(gravityPull = 1, toroidalWeave = 1): number {
  const pull = sanitizeChatKernelScalar(gravityPull, 1);
  const weave = sanitizeChatKernelScalar(toroidalWeave, 1);
  return Math.min(CHAT_KERNEL_ENERGY_MAX, Math.max(CHAT_KERNEL_ENERGY_MIN, pull * (0.5 + weave * 0.5)));
}

export function shouldFreezeChatKernel(energy: number): boolean {
  const e = Number.isFinite(energy) ? energy : 0;
  return e < CHAT_KERNEL_FREEZE_BELOW;
}

export function attachChatKernelEnergy(
  stepped: { energy?: number; frozen?: boolean } | null | undefined,
  state?: { gravityPull?: number; toroidalWeave?: number } | null,
) {
  const dest = stepped || {};
  const energy = chatKernelEnergy(state && state.gravityPull, state && state.toroidalWeave);
  dest.energy = energy;
  dest.frozen = shouldFreezeChatKernel(energy);
  return dest;
}

export function shouldSkipCpuInstanceMatrix(count: number): boolean {
  return count >= INSTANCE_OFFSET_MIN && count <= NODE_CAP;
}

export function shouldSkipCpuInstanceMatrixWhenTfOff(count: number, tfEnabled = false): boolean {
  return !tfEnabled && shouldSkipCpuInstanceMatrix(count);
}

export function chatKernelPulse(state: { gravityPull?: number; lastPulse?: number; lastPulseAt?: number }, pulse: unknown) {
  const dest = state || {};
  const raw = pulse && typeof pulse === 'object' && 'pulse' in (pulse as object)
    ? (pulse as { pulse: unknown }).pulse
    : pulse;
  const value = sanitizeChatKernelScalar(raw, dest.gravityPull ?? 1);
  dest.gravityPull = Math.min(3, Math.max(0.1, value));
  dest.lastPulse = dest.gravityPull;
  dest.lastPulseAt = Date.now();
  return dest;
}

export function cycleChatKernelGeometry(current?: string | null, direction: 1 | -1 = 1) {
  const list = CHAT_KERNEL_CHAT_GEOMETRIES;
  const idx = (list as readonly string[]).indexOf(current || '');
  const start = idx >= 0 ? idx : list.indexOf('torus');
  return list[(start + direction + list.length) % list.length];
}

export function chatKernelLedgerEnvelope(seed?: {
  energy?: number;
  geometry?: string;
  t?: number;
  idx?: number;
  sheetCount?: number | null;
  authenticated?: boolean;
  ready?: boolean;
  frozen?: boolean;
  sheetMatch?: boolean;
}) {
  const src = seed || {};
  const energy = Number.isFinite(src.energy) ? (src.energy as number) : 0;
  return {
    event: 'ledger_pulse',
    stage: STAGE,
    session: CHAT_KERNEL_SESSION_HASH,
    energy,
    frozen: src.frozen ?? shouldFreezeChatKernel(energy),
    geometry: src.geometry || 'torus',
    t: Number.isFinite(src.t) ? src.t : 0,
    idx: Number.isFinite(src.idx) ? src.idx : 0,
    sheetCount: Number.isFinite(src.sheetCount as number) ? src.sheetCount : null,
    sheetMatch: !!src.sheetMatch,
    authenticated: !!src.authenticated,
    ready: !!src.ready && !shouldFreezeChatKernel(energy),
    tokenInEnvelope: false,
    next: 561,
  };
}

export function chatKernelMemoryEngram(seed?: {
  energy?: number;
  geometry?: string;
  frozen?: boolean;
}) {
  const src = seed || {};
  const energy = Number.isFinite(src.energy) ? (src.energy as number) : 0;
  return {
    event: 'memory_engram',
    stage: STAGE,
    folder: CHAT_KERNEL_ENGRAM_FOLDER,
    session: CHAT_KERNEL_SESSION_HASH,
    geometry: src.geometry || 'torus',
    energy,
    frozen: src.frozen ?? shouldFreezeChatKernel(energy),
    secrets: false,
    tokenInEnvelope: false,
    next: 561,
  };
}

/** Stage 560 enhanced session: four cases + reused target + weave/guards + gravity-scaled lerp + optional uniforms including uPhi/uEnergy/uBand + angle wrap + radii clamp + scalar sanitize + pulse map + geometry cycler + TF-off CPU skip + energy/freeze + public-band HUD + memory engram. Enhanced from current chat kernel paste. Major parentheses form held. uTime then uGravity only in raw paste. Torus is the only fallthrough. */
export const CHAT_KERNEL_SESSION_ENHANCED = `update(t) {
    if (this.material && this.material.uniforms) {
        if (this.material.uniforms.uTime) this.material.uniforms.uTime.value = t;
        if (this.material.uniforms.uGravity) this.material.uniforms.uGravity.value = state.gravityPull;
        if (this.material.uniforms.uWeave) this.material.uniforms.uWeave.value = state.toroidalWeave;
        if (this.material.uniforms.uBlend) this.material.uniforms.uBlend.value = state.blend || 0.5;
        if (this.material.uniforms.uPhi) this.material.uniforms.uPhi.value = this.phi;
        if (this.material.uniforms.uEnergy) this.material.uniforms.uEnergy.value = Math.min(4, Math.max(0.05, (Number(state.gravityPull) || 1) * (0.5 + (Number(state.toroidalWeave) || 1) * 0.5)));
        if (this.material.uniforms.uBand) this.material.uniforms.uBand.value = state.publicBand || 0;
    }

    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    this.phi += 0.007 * state.toroidalWeave;
    const twoPi = Math.PI * 2;
    this.theta = ((this.theta % twoPi) + twoPi) % twoPi;
    this.phi = ((this.phi % twoPi) + twoPi) % twoPi;
    
    let x, y, z;
    let major = 10 + (this.idx * 2);
    let minor = 3 + (state.toroidalWeave * 2);
    if (major > 96) major = 96;
    if (major < 2) major = 2;
    if (minor > 24) minor = 24;
    if (minor < 0.25) minor = 0.25;

    switch(targetState.geometry) {
        case 'infinity': {
            const scale = major * 1.5;
            const denom = 1 + Math.pow(Math.sin(this.theta), 2);
            x = (scale * Math.cos(this.theta)) / denom;
            z = (scale * Math.sin(this.theta) * Math.cos(this.theta)) / denom;
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
        }
        case 'hamiltonian': {
            const hScale = major;
            x = hScale * Math.cos(this.theta * 3) * Math.cos(this.theta);
            z = hScale * Math.cos(this.theta * 3) * Math.sin(this.theta);
            y = hScale * Math.sin(this.theta * 3) + (Math.sin(t) * 2);
            break;
        }
        case 'triangular': {
            const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));
            x = major * Math.cos(tAngle) + minor * Math.cos(this.theta * 5);
            z = major * Math.sin(tAngle) + minor * Math.sin(this.theta * 5);
            y = (this.idx % 3 - 1) * major * 0.5 + Math.sin(t) * minor;
            break;
        }
        case 'torus':
        default: {
            x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
            z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
        }
    }

    if (!Number.isFinite(x)) x = 0;
    if (!Number.isFinite(y)) y = 0;
    if (!Number.isFinite(z)) z = 0;

    const pull = Math.min(1.85, Math.max(0.15, Number(state.gravityPull) || 1));
    const weave = Number(state.toroidalWeave) || 1;
    const energy = Math.min(4, Math.max(0.05, pull * (0.5 + weave * 0.5)));
    if (energy < 0.12) return;
    if (!this._kernelTarget) this._kernelTarget = new THREE.Vector3();
    this._kernelTarget.set(x, y, z);
    if (this.mesh && this.mesh.position) {
        this.mesh.position.lerp(this._kernelTarget, 0.05 * pull);
    }
}`;

export { wrapAngle as wrapChatKernelAngle, clampRadii as clampChatKernelRadii };
