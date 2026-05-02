import { DefenseStats, ValidationResult, DefenseViolation } from '../types/character';

/**
 * Validates that defense pairs stay within Power Level limits
 * Rule: Defense A + Defense B ≤ 2 × PL
 */
export function validateDefenses(powerLevel: number, defenses: DefenseStats): ValidationResult {
  const violations: DefenseViolation[] = [];
  const limit = 2 * powerLevel;

  // Define defense pairs to check
  const pairs: [keyof DefenseStats, keyof DefenseStats][] = [
    ['dodge', 'toughness'],
    ['parry', 'toughness'],
    ['fortitude', 'will'],
  ];

  pairs.forEach(([defenseA, defenseB]) => {
    const valueA = defenses[defenseA];
    const valueB = defenses[defenseB];
    const sum = valueA + valueB;

    if (sum > limit) {
      violations.push({
        defenseA: formatDefenseName(defenseA),
        defenseB: formatDefenseName(defenseB),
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

function formatDefenseName(defense: string): string {
  return defense.charAt(0).toUpperCase() + defense.slice(1);
}
