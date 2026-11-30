export type EpoxySystem = 'diy_kit' | 'pro_flake' | 'polyaspartic' | 'metallic';
export type SlabCondition = 'good' | 'minor_cracks' | 'heavy_repair';
export type FlakeBroadcast = 'none' | 'light' | 'medium' | 'full';

export interface EpoxyEstimateInput {
  sqFt: number;
  system?: EpoxySystem;
  condition?: SlabCondition;
  flakeBroadcast?: FlakeBroadcast;
}

export interface EpoxyEstimateResult {
  sqFt: number;
  system: EpoxySystem;
  systemLabel: string;
  condition: SlabCondition;
  conditionLabel: string;
  flakeBroadcast: FlakeBroadcast;
  perSqFt: { low: number; high: number };
  totalUsd: { low: number; midpoint: number; high: number };
  materials: { epoxyGallons: number; flakeLbs: number; recommendedCoats: number };
}

export const SYSTEM_RATES: Record<EpoxySystem, { label: string; lowPerSqFt: number; highPerSqFt: number; sqFtPerGallon: number; coats: number }>;
export const PREP_ADDERS: Record<SlabCondition, { label: string; lowPerSqFt: number; highPerSqFt: number }>;
export function estimateEpoxyFloorCost(input: EpoxyEstimateInput): EpoxyEstimateResult;
