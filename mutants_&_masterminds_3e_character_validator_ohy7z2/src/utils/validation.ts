import { DefenseStats, ValidationResult, DefenseViolation } from '../types/character';

/**
 * Validates that defense pairs stay within Power Level limits
 * M&M 3e Rule: Defense A + Defense B ≤ 2 × PL
 */
export function validateDefenses(
  defenses: DefenseStats,
  powerLevel: number
): ValidationResult {
  const violations: DefenseViolation[] = [];
  const limit = 2 * powerLevel;

  // Define the three defense pairs that must be checked
  const defensePairs: Array<{
    defenseA: keyof DefenseStats;
    defenseB: keyof DefenseStats;
    label: string;
  }> = [
    { defenseA: 'dodge', defenseB: 'toughness', label: 'Dodge + Toughness' },
    { defenseA: 'parry', defenseB: 'toughness', label: 'Parry + Toughness' },
    { defenseA: 'fortitude', defenseB: 'will', label: 'Fortitude + Will' },
  ];

  // Check each defense pair
  defensePairs.forEach(({ defenseA, defenseB, label }) => {
    const valueA = defenses[defenseA] || 0;
    const valueB = defenses[defenseB] || 0;
    const sum = valueA + valueB;

    if (sum > limit) {
      violations.push({
        defenseA: capitalizeFirst(defenseA),
        defenseB: capitalizeFirst(defenseB),
        valueA,
        valueB,
        sum,
        limit,
      });
    }
  });

  return {
    isValid: violations.length === 0,
    violations,
  };
}

/**
 * Helper function to capitalize first letter
 */
function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Validates a single defense pair
 */
export function validateDefensePair(
  valueA: number,
  valueB: number,
  powerLevel: number
): { isValid: boolean; total: number; limit: number } {
  const total = valueA + valueB;
  const limit = 2 * powerLevel;

  return {
    isValid: total <= limit,
    total,
    limit,
  };
}
