import { AbilityStats, DefenseStats, SelectedAdvantage } from '../types/character';
import { ADVANTAGES } from '../data/advantages';

/**
 * Calculates defenses based on abilities, manual adjustments, and advantages
 * M&M 3e Rules:
 * - Agility → Dodge
 * - Stamina → Toughness AND Fortitude
 * - Fighting → Parry
 * - Awareness → Will
 */
export function calculateDefenses(
  abilities: AbilityStats,
  manualAdjustments: DefenseStats,
  selectedAdvantages: SelectedAdvantage[] = []
): DefenseStats {
  // Calculate base defenses from abilities + manual ranks
  const baseDefenses = {
    dodge: abilities.agility + manualAdjustments.dodge,
    parry: abilities.fighting + manualAdjustments.parry,
    fortitude: abilities.stamina + manualAdjustments.fortitude,
    toughness: abilities.stamina + manualAdjustments.toughness,
    will: abilities.awareness + manualAdjustments.will,
  };

  // Add bonuses from advantages
  const advantageBonuses = calculateAdvantageBonuses(selectedAdvantages);

  return {
    dodge: baseDefenses.dodge + advantageBonuses.dodge,
    parry: baseDefenses.parry + advantageBonuses.parry,
    fortitude: baseDefenses.fortitude + advantageBonuses.fortitude,
    toughness: baseDefenses.toughness + advantageBonuses.toughness,
    will: baseDefenses.will + advantageBonuses.will,
  };
}

/**
 * Calculates defense bonuses from selected advantages
 */
export function calculateAdvantageBonuses(selectedAdvantages: SelectedAdvantage[]): DefenseStats {
  const bonuses: DefenseStats = {
    dodge: 0,
    parry: 0,
    fortitude: 0,
    toughness: 0,
    will: 0,
  };

  selectedAdvantages.forEach(selected => {
    const advantage = ADVANTAGES.find(adv => adv.id === selected.advantageId);
    if (advantage?.defenseBonus) {
      const { defense, perRank } = advantage.defenseBonus;
      bonuses[defense] += perRank * selected.ranks;
    }
  });

  return bonuses;
}

/**
 * Gets the base defense value from abilities only
 */
export function getBaseDefense(abilities: AbilityStats, defense: keyof DefenseStats): number {
  switch (defense) {
    case 'dodge':
      return abilities.agility;
    case 'parry':
      return abilities.fighting;
    case 'fortitude':
      return abilities.stamina;
    case 'toughness':
      return abilities.stamina;
    case 'will':
      return abilities.awareness;
    default:
      return 0;
  }
}
