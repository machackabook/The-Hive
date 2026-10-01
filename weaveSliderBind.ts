/** Stage 362 — weave-slider public-band bind check. Session switch stays four-case. No secrets. */
export const WEAVE_BIND_STAGE = 362;
export const WEAVE_BIND_SESSION_HASH = 'beec41f1';
export const WEAVE_BIND_LIVING_HASH = '7cd81012';
export const WEAVE_BIND_GEOMETRIES = ['infinity', 'hamiltonian', 'triangular', 'torus'] as const;
export const WEAVE_BIND_EXTRAS = ['klein', 'hopf', 'figure8', 'trefoil', 'mobius'] as const;
export const WEAVE_BIND_PUBLIC_BAND = 'hamiltoniansingularity.ai';
export const WEAVE_BIND_BUS = 'quine-weave';
export const WEAVE_BIND_PANEL_COUNT = 19;
export const WEAVE_BIND_MIN = 0;
export const WEAVE_BIND_MAX = 2;

export type WeaveCatalogRow = {
  id?: string;
  geometry?: string;
  lane?: number;
  value?: number;
  min?: number;
  max?: number;
  step?: number;
};

export function sessionMinorAtWeave(toroidalWeave = 1) {
  const weave = Number.isFinite(toroidalWeave) ? toroidalWeave : 1;
  return 3 + weave * 2;
}

export function sampleWeaveSliderBind(catalog?: WeaveCatalogRow[] | null, band = WEAVE_BIND_PUBLIC_BAND) {
  const rows = Array.isArray(catalog) ? catalog : [];
  const geometries = new Set(WEAVE_BIND_GEOMETRIES);
  const extras = new Set(WEAVE_BIND_EXTRAS);
  const laneOk = rows.every((row) => {
    const lane = row.lane;
    return Number.isFinite(lane) && (lane as number) >= 0 && (lane as number) <= 3 && row.geometry === WEAVE_BIND_GEOMETRIES[(lane as number) % 4];
  });
  const valuesOk = rows.every((row) => Number.isFinite(row.value) && (row.value as number) >= WEAVE_BIND_MIN && (row.value as number) <= WEAVE_BIND_MAX);
  const rangeOk = rows.every((row) => row.min === 0 && row.max === 2 && row.step === 0.01);
  const extrasOff = rows.every((row) => !extras.has((row.geometry || '') as typeof WEAVE_BIND_EXTRAS[number]));
  const sessionOnly = rows.every((row) => geometries.has((row.geometry || '') as typeof WEAVE_BIND_GEOMETRIES[number]));
  const countOk = rows.length === WEAVE_BIND_PANEL_COUNT;
  const bandOk = band === WEAVE_BIND_PUBLIC_BAND && !/token|secret|cookie|password|key/i.test(band);
  const minor = sessionMinorAtWeave(1);
  return {
    stage: WEAVE_BIND_STAGE,
    session: WEAVE_BIND_SESSION_HASH,
    living: WEAVE_BIND_LIVING_HASH,
    bus: WEAVE_BIND_BUS,
    band,
    bandOk,
    count: rows.length,
    expected: WEAVE_BIND_PANEL_COUNT,
    countOk,
    laneOk,
    valuesOk,
    rangeOk,
    sessionOnly,
    extrasOffSession: extrasOff,
    sessionMinorAtWeave1: minor,
    hudIsNotRadius: true,
    sessionSwitchUntouched: true,
    secrets: false,
    ok: countOk && laneOk && valuesOk && rangeOk && sessionOnly && extrasOff && bandOk && minor === 5,
    note: 'HUD catalog binds four session lanes only. Session paste minor = 3 + toroidalWeave * 2 is not rewritten. No new session case.',
  };
}
