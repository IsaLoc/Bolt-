import { PowerTemplate } from '../types/power';

/**
 * Pre-built Power Templates - Common M&M 3e Power Profiles
 * Each template can be selected and customized by the user
 */
export const POWER_TEMPLATES: PowerTemplate[] = [
  // OFFENSIVE POWERS
  {
    id: 'fire-blast',
    name: 'Fire Blast',
    description: 'A ranged blast of fire that damages targets at a distance',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['ranged'],
    suggestedRanks: 10,
    icon: '🔥',
    tags: ['elemental', 'ranged', 'fire'],
  },
  {
    id: 'lightning-bolt',
    name: 'Lightning Bolt',
    description: 'A powerful electrical attack that can strike multiple targets',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['ranged', 'multiattack'],
    suggestedRanks: 8,
    icon: '⚡',
    tags: ['elemental', 'ranged', 'electricity'],
  },
  {
    id: 'super-strength-punch',
    name: 'Super Strength Punch',
    description: 'Enhanced melee damage from superhuman strength',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: [],
    suggestedRanks: 12,
    icon: '👊',
    tags: ['melee', 'strength'],
  },
  {
    id: 'energy-blast',
    name: 'Energy Blast',
    description: 'A versatile ranged energy attack',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['ranged'],
    suggestedRanks: 10,
    icon: '💥',
    tags: ['energy', 'ranged'],
  },
  {
    id: 'explosive-blast',
    name: 'Explosive Blast',
    description: 'An area-effect explosion that damages all targets in range',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['ranged', 'area'],
    suggestedRanks: 8,
    icon: '💣',
    tags: ['area', 'ranged', 'explosive'],
  },
  {
    id: 'mind-blast',
    name: 'Mind Blast',
    description: 'A psychic attack that afflicts targets with mental conditions',
    category: 'offensive',
    baseEffect: 'affliction',
    appliedModifiers: ['ranged'],
    suggestedRanks: 8,
    icon: '🧠',
    tags: ['mental', 'ranged', 'psychic'],
  },
  {
    id: 'paralysis-touch',
    name: 'Paralysis Touch',
    description: 'A touch attack that paralyzes the target',
    category: 'offensive',
    baseEffect: 'affliction',
    appliedModifiers: [],
    suggestedRanks: 10,
    icon: '🫳',
    tags: ['melee', 'condition'],
  },

  // DEFENSIVE POWERS
  {
    id: 'force-field',
    name: 'Force Field',
    description: 'An energy barrier that provides protection against attacks',
    category: 'defensive',
    baseEffect: 'protection',
    appliedModifiers: ['impervious'],
    suggestedRanks: 10,
    icon: '🛡️',
    tags: ['defense', 'energy'],
  },
  {
    id: 'invulnerability',
    name: 'Invulnerability',
    description: 'Superhuman durability and resistance to damage',
    category: 'defensive',
    baseEffect: 'protection',
    appliedModifiers: ['impervious'],
    suggestedRanks: 12,
    icon: '💎',
    tags: ['defense', 'durability'],
  },
  {
    id: 'regeneration',
    name: 'Regeneration',
    description: 'Rapid healing that provides sustained protection',
    category: 'defensive',
    baseEffect: 'protection',
    appliedModifiers: ['sustained'],
    suggestedRanks: 8,
    icon: '💚',
    tags: ['defense', 'healing'],
  },

  // MOVEMENT POWERS
  {
    id: 'super-speed-flight',
    name: 'Super Speed Flight',
    description: 'Fly through the air at incredible speeds',
    category: 'movement',
    baseEffect: 'flight',
    appliedModifiers: [],
    suggestedRanks: 8,
    icon: '🦅',
    tags: ['movement', 'flight'],
  },
  {
    id: 'rocket-flight',
    name: 'Rocket Flight',
    description: 'Mechanical flight powered by rockets or jets',
    category: 'movement',
    baseEffect: 'flight',
    appliedModifiers: ['removable'],
    suggestedRanks: 6,
    icon: '🚀',
    tags: ['movement', 'flight', 'device'],
  },

  // CONTROL POWERS
  {
    id: 'telekinesis',
    name: 'Telekinesis',
    description: 'Move objects with your mind at a distance',
    category: 'control',
    baseEffect: 'move-object',
    appliedModifiers: [],
    suggestedRanks: 8,
    icon: '🌀',
    tags: ['mental', 'control', 'psychic'],
  },
  {
    id: 'magnetic-control',
    name: 'Magnetic Control',
    description: 'Control metal objects through magnetism',
    category: 'control',
    baseEffect: 'move-object',
    appliedModifiers: ['limited-half'],
    suggestedRanks: 10,
    icon: '🧲',
    tags: ['control', 'metal', 'magnetic'],
  },

  // COMBO POWERS
  {
    id: 'laser-vision',
    name: 'Laser Vision',
    description: 'Penetrating eye beams that ignore some defenses',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['ranged', 'penetrating'],
    suggestedRanks: 10,
    icon: '👁️',
    tags: ['ranged', 'energy', 'vision'],
  },
  {
    id: 'ice-blast',
    name: 'Ice Blast',
    description: 'A freezing attack that can slow or immobilize targets',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['ranged'],
    suggestedRanks: 8,
    icon: '❄️',
    tags: ['elemental', 'ranged', 'ice'],
  },
  {
    id: 'sonic-scream',
    name: 'Sonic Scream',
    description: 'A devastating area-effect sonic attack',
    category: 'offensive',
    baseEffect: 'damage',
    appliedModifiers: ['area'],
    suggestedRanks: 8,
    icon: '📢',
    tags: ['area', 'sonic', 'sound'],
  },
  {
    id: 'power-armor',
    name: 'Power Armor',
    description: 'Removable technological armor providing protection',
    category: 'defensive',
    baseEffect: 'protection',
    appliedModifiers: ['removable', 'impervious'],
    suggestedRanks: 10,
    icon: '🤖',
    tags: ['defense', 'device', 'technology'],
  },
];

/**
 * Get template by ID
 */
export function getTemplateById(id: string): PowerTemplate | undefined {
  return POWER_TEMPLATES.find(template => template.id === id);
}

/**
 * Get templates by category
 */
export function getTemplatesByCategory(category: string): PowerTemplate[] {
  return POWER_TEMPLATES.filter(template => template.category === category);
}

/**
 * Get templates by tag
 */
export function getTemplatesByTag(tag: string): PowerTemplate[] {
  return POWER_TEMPLATES.filter(template => template.tags.includes(tag));
}

/**
 * Search templates by name or description
 */
export function searchTemplates(query: string): PowerTemplate[] {
  const lowerQuery = query.toLowerCase();
  return POWER_TEMPLATES.filter(
    template =>
      template.name.toLowerCase().includes(lowerQuery) ||
      template.description.toLowerCase().includes(lowerQuery) ||
      template.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}
