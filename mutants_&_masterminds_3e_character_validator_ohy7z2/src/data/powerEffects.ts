import { PowerEffect, PowerModifier } from '../types/power';

// CORE POWER EFFECTS - M&M 3e Hero's Handbook
export const POWER_EFFECTS: PowerEffect[] = [
  {
    id: 'damage',
    name: 'Damage',
    baseCost: 1, // 1 PP per rank
    type: 'attack',
    description: 'Inflicts damage on a target. Resisted by Toughness.',
    category: 'offensive',
  },
  {
    id: 'flight',
    name: 'Flight',
    baseCost: 2, // 2 PP per rank
    type: 'movement',
    description: 'Allows you to fly through the air at increasing speeds.',
    category: 'movement',
  },
  {
    id: 'protection',
    name: 'Protection',
    baseCost: 1, // 1 PP per rank
    type: 'defense',
    description: 'Increases your Toughness defense against damage.',
    category: 'defensive',
  },
  {
    id: 'affliction',
    name: 'Affliction',
    baseCost: 1, // 1 PP per rank
    type: 'attack',
    description: 'Imposes conditions on a target. Resisted by Fortitude, Will, or other defenses.',
    category: 'offensive',
  },
  {
    id: 'move-object',
    name: 'Move Object',
    baseCost: 2, // 2 PP per rank
    type: 'control',
    description: 'Allows you to move objects at a distance using telekinesis or similar effects.',
    category: 'control',
  },
];

// POWER MODIFIERS - Extras and Flaws
export const POWER_MODIFIERS: PowerModifier[] = [
  // EXTRAS (increase cost)
  {
    id: 'ranged',
    name: 'Ranged',
    type: 'extra',
    costModifier: 1, // +1 PP per rank
    isFlat: false,
    description: 'The effect can be used at range instead of only close/touch.',
    applicableEffects: ['damage', 'affliction', 'move-object'],
  },
  {
    id: 'area',
    name: 'Area',
    type: 'extra',
    costModifier: 1, // +1 PP per rank
    isFlat: false,
    description: 'The effect affects an area rather than a single target.',
    applicableEffects: ['damage', 'affliction'],
  },
  {
    id: 'sustained',
    name: 'Sustained',
    type: 'extra',
    costModifier: 1, // +1 PP per rank
    isFlat: false,
    description: 'The effect lasts as long as you sustain it with a free action.',
    applicableEffects: ['damage', 'affliction', 'move-object'],
  },
  {
    id: 'multiattack',
    name: 'Multiattack',
    type: 'extra',
    costModifier: 1, // +1 PP per rank
    isFlat: false,
    description: 'The effect can strike multiple times in rapid succession.',
    applicableEffects: ['damage'],
  },
  {
    id: 'penetrating',
    name: 'Penetrating',
    type: 'extra',
    costModifier: 1, // +1 PP per rank (flat cost)
    isFlat: true,
    description: 'The effect ignores an amount of Impervious Toughness equal to its rank.',
    applicableEffects: ['damage'],
  },
  {
    id: 'impervious',
    name: 'Impervious',
    type: 'extra',
    costModifier: 1, // +1 PP per rank (flat cost)
    isFlat: true,
    description: 'Your Protection is Impervious, ignoring damage below its rank.',
    applicableEffects: ['protection'],
  },

  // FLAWS (decrease cost)
  {
    id: 'limited-close',
    name: 'Limited (Close Range)',
    type: 'flaw',
    costModifier: -1, // -1 PP per rank
    isFlat: false,
    description: 'The effect only works at close/touch range.',
    applicableEffects: ['damage', 'affliction'],
  },
  {
    id: 'limited-half',
    name: 'Limited (Half Effect)',
    type: 'flaw',
    costModifier: -1, // -1 PP per rank
    isFlat: false,
    description: 'The effect only works at half effectiveness in certain situations.',
    applicableEffects: ['damage', 'protection', 'affliction', 'move-object'],
  },
  {
    id: 'unreliable',
    name: 'Unreliable',
    type: 'flaw',
    costModifier: -1, // -1 PP per rank
    isFlat: false,
    description: 'The effect only works 50% of the time (requires a roll).',
    applicableEffects: ['damage', 'flight', 'protection', 'affliction', 'move-object'],
  },
  {
    id: 'fades',
    name: 'Fades',
    type: 'flaw',
    costModifier: -1, // -1 PP per rank
    isFlat: false,
    description: 'The effect loses one rank per round after activation.',
    applicableEffects: ['damage', 'protection', 'affliction'],
  },
  {
    id: 'removable',
    name: 'Removable',
    type: 'flaw',
    costModifier: -1, // -1 PP per rank (flat cost)
    isFlat: true,
    description: 'The effect comes from a device that can be taken away.',
    applicableEffects: ['damage', 'flight', 'protection', 'affliction', 'move-object'],
  },
];

// Helper functions
export function getEffectById(id: string): PowerEffect | undefined {
  return POWER_EFFECTS.find(effect => effect.id === id);
}

export function getModifierById(id: string): PowerModifier | undefined {
  return POWER_MODIFIERS.find(mod => mod.id === id);
}

export function getModifiersForEffect(effectId: string): PowerModifier[] {
  return POWER_MODIFIERS.filter(mod => 
    !mod.applicableEffects || mod.applicableEffects.includes(effectId)
  );
}
