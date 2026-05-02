export interface DefenseStats {
  dodge: number;
  parry: number;
  fortitude: number;
  toughness: number;
  will: number;
}

export interface AbilityStats {
  strength: number;
  stamina: number;
  agility: number;
  dexterity: number;
  fighting: number;
  intellect: number;
  awareness: number;
  presence: number;
}

export interface ValidationResult {
  isValid: boolean;
  violations: DefenseViolation[];
}

export interface DefenseViolation {
  defenseA: string;
  defenseB: string;
  valueA: number;
  valueB: number;
  sum: number;
  limit: number;
}

export interface Advantage {
  id: string;
  name: string;
  type: 'ranked' | 'flat';
  maxRanks?: number;
  description: string;
  defenseBonus?: {
    defense: keyof DefenseStats;
    perRank: number;
  };
  skillBonus?: {
    skill: string;
    perRank: number;
  };
}

export interface SelectedAdvantage {
  advantageId: string;
  ranks: number;
}

export interface Skill {
  id: string;
  name: string;
  linkedAbility: keyof AbilityStats;
  description: string;
}

export interface SkillRank {
  skillId: string;
  ranks: number;
}

export interface Ability {
  id: string;
  name: string;
  linkedDefenses: string[];
}

export interface Character {
  id?: string;
  name: string;
  power_level: number;
  strength: number;
  stamina: number;
  agility: number;
  dexterity: number;
  fighting: number;
  intellect: number;
  awareness: number;
  presence: number;
  dodge: number;
  parry: number;
  fortitude: number;
  toughness: number;
  will: number;
  dodge_ranks: number;
  parry_ranks: number;
  fortitude_ranks: number;
  toughness_ranks: number;
  will_ranks: number;
  advantages: SelectedAdvantage[];
  skill_ranks: SkillRank[];
  is_valid: boolean;
  created_at?: string;
  updated_at?: string;
}
