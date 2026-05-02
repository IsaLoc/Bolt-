import { Skill } from '../types/character';

export const SKILLS: Skill[] = [
  // AGILITY-BASED SKILLS
  {
    id: 'acrobatics',
    name: 'Acrobatics',
    linkedAbility: 'agility',
    description: 'Balance, tumbling, gymnastics, and aerial maneuvers',
  },
  {
    id: 'sleight-of-hand',
    name: 'Sleight of Hand',
    linkedAbility: 'dexterity',
    description: 'Manual dexterity, pickpocketing, and legerdemain',
  },
  {
    id: 'stealth',
    name: 'Stealth',
    linkedAbility: 'agility',
    description: 'Hiding, moving silently, and avoiding detection',
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    linkedAbility: 'dexterity',
    description: 'Operating and maneuvering vehicles of all types',
  },

  // STRENGTH-BASED SKILLS
  {
    id: 'athletics',
    name: 'Athletics',
    linkedAbility: 'strength',
    description: 'Climbing, jumping, swimming, and feats of strength',
  },

  // FIGHTING-BASED SKILLS
  {
    id: 'close-combat',
    name: 'Close Combat',
    linkedAbility: 'fighting',
    description: 'Hand-to-hand and melee weapon combat',
  },
  {
    id: 'ranged-combat',
    name: 'Ranged Combat',
    linkedAbility: 'dexterity',
    description: 'Shooting and throwing attacks',
  },

  // AWARENESS-BASED SKILLS
  {
    id: 'insight',
    name: 'Insight',
    linkedAbility: 'awareness',
    description: 'Reading people, sensing motives, and detecting lies',
  },
  {
    id: 'perception',
    name: 'Perception',
    linkedAbility: 'awareness',
    description: 'Noticing details and detecting hidden things',
  },

  // INTELLECT-BASED SKILLS
  {
    id: 'expertise-current-events',
    name: 'Expertise: Current Events',
    linkedAbility: 'intellect',
    description: 'Knowledge of recent news and popular culture',
  },
  {
    id: 'expertise-history',
    name: 'Expertise: History',
    linkedAbility: 'intellect',
    description: 'Knowledge of historical events and figures',
  },
  {
    id: 'expertise-magic',
    name: 'Expertise: Magic',
    linkedAbility: 'intellect',
    description: 'Knowledge of magical lore and mystical traditions',
  },
  {
    id: 'expertise-science',
    name: 'Expertise: Science',
    linkedAbility: 'intellect',
    description: 'Knowledge of scientific principles and theories',
  },
  {
    id: 'expertise-streetwise',
    name: 'Expertise: Streetwise',
    linkedAbility: 'intellect',
    description: 'Knowledge of urban culture and criminal underworld',
  },
  {
    id: 'expertise-tactics',
    name: 'Expertise: Tactics',
    linkedAbility: 'intellect',
    description: 'Knowledge of military strategy and combat tactics',
  },
  {
    id: 'investigation',
    name: 'Investigation',
    linkedAbility: 'intellect',
    description: 'Researching, analyzing clues, and solving mysteries',
  },
  {
    id: 'technology',
    name: 'Technology',
    linkedAbility: 'intellect',
    description: 'Understanding and using technological devices',
  },
  {
    id: 'treatment',
    name: 'Treatment',
    linkedAbility: 'intellect',
    description: 'Medical knowledge and healing abilities',
  },

  // PRESENCE-BASED SKILLS
  {
    id: 'deception',
    name: 'Deception',
    linkedAbility: 'presence',
    description: 'Lying, disguising, and misleading others',
  },
  {
    id: 'intimidation',
    name: 'Intimidation',
    linkedAbility: 'presence',
    description: 'Threatening and coercing through fear',
  },
  {
    id: 'persuasion',
    name: 'Persuasion',
    linkedAbility: 'presence',
    description: 'Convincing, negotiating, and influencing others',
  },
];

// Helper function to get skill by ID
export function getSkillById(id: string): Skill | undefined {
  return SKILLS.find(skill => skill.id === id);
}

// Helper function to get skills by linked ability
export function getSkillsByAbility(abilityId: string): Skill[] {
  return SKILLS.filter(skill => skill.linkedAbility === abilityId);
}
