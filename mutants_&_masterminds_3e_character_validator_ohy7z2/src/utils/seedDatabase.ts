import { supabase } from './database';

const CORE_EFFECTS = [
  { id: 'damage', name: 'Damage', effect_type: 'Attack', action: 'Standard', range: 'Close', duration: 'Instant', base_cost: 1, description: 'Inflicts damage on a target.' },
  { id: 'flight', name: 'Flight', effect_type: 'Movement', action: 'Free', range: 'Personal', duration: 'Sustained', base_cost: 2, description: 'Allows you to fly.' },
  { id: 'protection', name: 'Protection', effect_type: 'Defense', action: 'None', range: 'Personal', duration: 'Permanent', base_cost: 1, description: 'Bonus to Toughness.' }
];

const CORE_MODIFIERS = [
  { id: 'ranged', name: 'Ranged', type: 'extra', cost_modifier: 1, is_flat: false, description: 'Increases range to Ranged.' },
  { id: 'area-burst', name: 'Area (Burst)', type: 'extra', cost_modifier: 1, is_flat: false, description: 'Hits a 30-foot radius.' }
];

const CORE_TEMPLATES = [
  { 
    name: 'Hellfire Burst', 
    category: 'Magic & Mystic',
    base_effect_id: 'damage', 
    descriptors: ['Fire', 'Magic'], 
    applied_modifiers: ['ranged', 'area-burst'], 
    cost_per_rank: 3, 
    description: 'A massive explosion of abyssal flame.' 
  },
  { 
    name: 'Jetpack', 
    category: 'Tech & Gadgets',
    base_effect_id: 'flight', 
    descriptors: ['Technology'], 
    applied_modifiers: [], 
    cost_per_rank: 2, 
    description: 'A strapped-on thruster pack.' 
  }
];

const CORE_ARCHETYPES = [
  {
    id: 'paragon',
    name: 'The Paragon',
    role: 'Flying Brick',
    description: 'The classic flying powerhouse. Strong, tough, and fast.',
    base_abilities: { strength: 12, stamina: 12, agility: 2, dexterity: 2, fighting: 8, intellect: 0, awareness: 2, presence: 3 },
    base_defenses: { dodge: 8, parry: 8, fortitude: 12, toughness: 12, will: 8 },
    suggested_powers: ['Flight', 'Protection', 'Immunity (Life Support)']
  }
];

export async function runDatabaseSeed() {
  console.log('Starting seed...');
  await supabase.from('mm_effects').upsert(CORE_EFFECTS);
  await supabase.from('mm_modifiers').upsert(CORE_MODIFIERS);
  await supabase.from('mm_power_templates').insert(CORE_TEMPLATES);
  await supabase.from('mm_archetypes').upsert(CORE_ARCHETYPES);
  alert('Database successfully seeded with Categories and Archetypes!');
} 