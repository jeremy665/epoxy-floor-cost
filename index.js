export const SYSTEM_RATES = {
  diy_kit: { label: 'DIY Water-Based Kit', lowPerSqFt: 1.5, highPerSqFt: 3.0, sqFtPerGallon: 250, coats: 2 },
  pro_flake: { label: 'Pro 100%-Solids Flake System', lowPerSqFt: 5.0, highPerSqFt: 8.5, sqFtPerGallon: 180, coats: 3 },
  polyaspartic: { label: 'Pro Polyaspartic 1-Day System', lowPerSqFt: 6.5, highPerSqFt: 11.0, sqFtPerGallon: 200, coats: 3 },
  metallic: { label: 'Pro Metallic Designer Epoxy', lowPerSqFt: 8.0, highPerSqFt: 14.0, sqFtPerGallon: 150, coats: 3 },
};

export const PREP_ADDERS = {
  good: { label: 'Clean bare concrete (grind only)', lowPerSqFt: 0.0, highPerSqFt: 0.5 },
  minor_cracks: { label: 'Minor cracks & pitting repair', lowPerSqFt: 0.75, highPerSqFt: 1.75 },
  heavy_repair: { label: 'Oil remediation, spalling or moisture barrier', lowPerSqFt: 2.0, highPerSqFt: 4.0 },
};

/**
 * Calculate deterministic epoxy garage floor cost range and material requirements.
 * @param {object} input
 * @param {number} input.sqFt - Garage floor area in square feet (e.g. 400 for 2-car)
 * @param {'diy_kit'|'pro_flake'|'polyaspartic'|'metallic'} [input.system='pro_flake']
 * @param {'good'|'minor_cracks'|'heavy_repair'} [input.condition='good']
 * @param {'none'|'light'|'medium'|'full'} [input.flakeBroadcast='medium']
 */
export function estimateEpoxyFloorCost({
  sqFt,
  system = 'pro_flake',
  condition = 'good',
  flakeBroadcast = 'medium',
}) {
  if (!Number.isFinite(sqFt) || sqFt <= 0 || sqFt > 50000) {
    throw new RangeError('sqFt must be a positive number up to 50,000');
  }
  const sys = SYSTEM_RATES[system];
  if (!sys) throw new Error(`Unknown system "${system}". Expected one of: ${Object.keys(SYSTEM_RATES).join(', ')}`);
  const prep = PREP_ADDERS[condition];
  if (!prep) throw new Error(`Unknown condition "${condition}". Expected one of: ${Object.keys(PREP_ADDERS).join(', ')}`);

  const flakeLbsPer100SqFt = { none: 0, light: 1, medium: 2.5, full: 12 }[flakeBroadcast];
  if (flakeLbsPer100SqFt === undefined) {
    throw new Error('flakeBroadcast must be one of: none, light, medium, full');
  }

  const lowPerSqFt = Number((sys.lowPerSqFt + prep.lowPerSqFt).toFixed(2));
  const highPerSqFt = Number((sys.highPerSqFt + prep.highPerSqFt).toFixed(2));
  const lowTotal = Math.round(sqFt * lowPerSqFt);
  const highTotal = Math.round(sqFt * highPerSqFt);
  const midpointTotal = Math.round((lowTotal + highTotal) / 2);

  // Include 10% waste margin on coating gallons
  const epoxyGallons = Number(((sqFt / sys.sqFtPerGallon) * 1.1).toFixed(1));
  const flakeLbs = Number(((sqFt / 100) * flakeLbsPer100SqFt).toFixed(1));

  return {
    sqFt,
    system,
    systemLabel: sys.label,
    condition,
    conditionLabel: prep.label,
    flakeBroadcast,
    perSqFt: { low: lowPerSqFt, high: highPerSqFt },
    totalUsd: { low: lowTotal, midpoint: midpointTotal, high: highTotal },
    materials: { epoxyGallons, flakeLbs, recommendedCoats: sys.coats },
  };
}
