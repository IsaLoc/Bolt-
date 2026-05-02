export interface PowerEffect {
  id: string;
  name: string;
  baseCost: number;
  type: 'attack' | 'defense' | 'movement' | 'control' | 'sensory' | 'general';
  description: string;
  category: 'offensive' | 'defensive' | 'movement' | 'control' | 'utility';
}

export interface PowerModifier {
  id: string;
  name: string;
  type: 'extra' | 'flaw';
  costModifier: number;
  isFlat: boolean;
  description: string;
  applicableEffects?: string[];
}

export interface SelectedModifier {
  modifierId: string;
  ranks?: number;
}

// NEW: Custom modifier structure
export interface CustomModifier {
  name: string;
  type: 'ranked' | 'flat';
  value: number; // Positive for Extras, Negative for Flaws
}

// NEW: Removable types for Gadgets
export type RemovableType = 'none' | 'removable' | 'easily_removable';

export interface Power {
  id: string;
  name: string;
  effectId: string;
  ranks: number;
  modifiers: SelectedModifier[];
  description?: string;
  // NEW: Advanced modifier fields
  customModifiers: CustomModifier[];
  removableType: RemovableType;
  isAlternateEffect: boolean;
  parentId: string | null;
}

export interface PowerCostBreakdown {
  baseCost: number;
  extrasTotal: number;
  flawsTotal: number;
  customRankedTotal: number;
  customFlatTotal: number;
  effectiveCostPerRank: number;
  isFractional: boolean;
  rankedCost: number;
  flatModifiers: number;
  subtotalBeforeAE: number;
  isAlternateEffect: boolean;
  alternateEffectOverride: number;
  removableDiscount: number;
  totalCost: number;
  isMinimumCost: boolean;
}

export interface PowerTemplate {
  id: string;
  name: string;
  description: string;
  category: 'offensive' | 'defensive' | 'movement' | 'control' | 'utility';
  baseEffect: string; // Effect ID
  appliedModifiers: string[]; // Modifier IDs
  suggestedRanks: number;
  icon: string;
  tags: string[];
}
