import { createClient } from '@supabase/supabase-js';
import { SelectedAdvantage, SkillRank } from '../types/character';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create Supabase client only if credentials are provided
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface Character {
  id?: string;
  name: string;
  power_level: number;
  // Abilities
  strength: number;
  stamina: number;
  agility: number;
  dexterity: number;
  fighting: number;
  intellect: number;
  awareness: number;
  presence: number;
  // Total defenses (calculated from abilities + ranks + advantages)
  dodge: number;
  parry: number;
  fortitude: number;
  toughness: number;
  will: number;
  // Manual defense ranks (bought separately)
  dodge_ranks: number;
  parry_ranks: number;
  fortitude_ranks: number;
  toughness_ranks: number;
  will_ranks: number;
  // Advantages
  advantages: SelectedAdvantage[];
  // Skills
  skill_ranks: SkillRank[];
  // Validation
  is_valid: boolean;
  created_at?: string;
  updated_at?: string;
}
