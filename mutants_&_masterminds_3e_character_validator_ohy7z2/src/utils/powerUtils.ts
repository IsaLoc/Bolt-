import { Power, PowerCostBreakdown, PowerEffect, PowerModifier } from '../types/power';
import { getEffectById, getModifierById } from '../data/powerEffects';

// MINIMUM COST RULE: Cannot drop below 1 PP per 5 ranks (0.2 PP per rank)
const MINIMUM_COST_PER_RANK = 0.2;

/**
 * Calculate the total cost of a power with M&M 3e fractional math and all modifiers
 * 
 * STEP A: Calculate Ranked Cost with Fractional Math
 * STEP B: Add Flat Modifiers
 * STEP C: Apply Alternate Effect Override (1 PP flat)
 * STEP D: Apply Removable Discount
 */
export function calculatePowerCost(power: Power): PowerCostBreakdown {
  const effect = getEffectById(power.effectId);
  if (!effect) {
    return {
      baseCost: 0,
      extrasTotal: 0,
      flawsTotal: 0,
      customRankedTotal: 0,
      customFlatTotal: 0,
      effectiveCostPerRank: 0,
      isFractional: false,
      rankedCost: 0,
      flatModifiers: 0,
      subtotalBeforeAE: 0,
      isAlternateEffect: false,
      alternateEffectOverride: 0,
      removableDiscount: 0,
      totalCost: 0,
      isMinimumCost: false,
    };
  }

  const baseCost = effect.baseCost;
  let extrasTotal = 0;
  let flawsTotal = 0;
  let flatModifiers = 0;

  // Calculate standard modifier costs
  power.modifiers.forEach((selectedMod) => {
    const modifier = getModifierById(selectedMod.modifierId);
    if (!modifier) return;

    if (modifier.isFlat) {
      flatModifiers += modifier.costModifier * (selectedMod.ranks || 1);
    } else {
      if (modifier.type === 'extra') {
        extrasTotal += modifier.costModifier;
      } else {
        flawsTotal += Math.abs(modifier.costModifier);
      }
    }
  });

  // Calculate custom modifier costs
  let customRankedTotal = 0;
  let customFlatTotal = 0;

  power.customModifiers.forEach((customMod) => {
    if (customMod.type === 'ranked') {
      customRankedTotal += customMod.value;
    } else {
      customFlatTotal += customMod.value;
    }
  });

  // STEP A: Calculate Ranked Cost with Fractional Math
  const effectiveCostPerRank = baseCost + extrasTotal - flawsTotal + customRankedTotal;
  
  let rankedCost = 0;
  let isFractional = false;

  if (effectiveCostPerRank < 1 && effectiveCostPerRank > 0) {
    // M&M 3e Fractional Math: rank / (2 - effectiveCostPerRank)
    isFractional = true;
    rankedCost = Math.ceil(power.ranks / (2 - effectiveCostPerRank));
  } else if (effectiveCostPerRank >= 1) {
    // Standard calculation
    rankedCost = power.ranks * effectiveCostPerRank;
  } else {
    // Apply minimum cost floor
    rankedCost = power.ranks * MINIMUM_COST_PER_RANK;
  }

  // STEP B: Add Flat Modifiers
  const totalFlatModifiers = flatModifiers + customFlatTotal;
  const subtotalBeforeAE = rankedCost + totalFlatModifiers;

  // STEP C: Apply Alternate Effect Override
  let finalCost = subtotalBeforeAE;
  let alternateEffectOverride = 0;

  if (power.isAlternateEffect) {
    alternateEffectOverride = 1;
    finalCost = 1; // Alternate Effects always cost 1 PP flat
  }

  // STEP D: Apply Removable Discount (only if not an AE)
  let removableDiscount = 0;

  if (!power.isAlternateEffect && power.removableType !== 'none') {
    if (power.removableType === 'removable') {
      // Removable: -1 PP per 5 PP (round up)
      removableDiscount = Math.ceil(finalCost / 5) * 1;
    } else if (power.removableType === 'easily_removable') {
      // Easily Removable: -2 PP per 5 PP (round up)
      removableDiscount = Math.ceil(finalCost / 5) * 2;
    }
    
    finalCost = Math.max(1, finalCost - removableDiscount); // Minimum 1 PP
  }

  const isMinimumCost = effectiveCostPerRank < MINIMUM_COST_PER_RANK && !power.isAlternateEffect;

  return {
    baseCost,
    extrasTotal,
    flawsTotal,
    customRankedTotal,
    customFlatTotal,
    effectiveCostPerRank,
    isFractional,
    rankedCost,
    flatModifiers: totalFlatModifiers,
    subtotalBeforeAE,
    isAlternateEffect: power.isAlternateEffect,
    alternateEffectOverride,
    removableDiscount,
    totalCost: finalCost,
    isMinimumCost,
  };
}

/**
 * Validate if an attack power violates PL limits
 * Rule: Power Rank + Attack Bonus <= 2 * PL
 */
export function validateAttackPower(
  power: Power,
  attackBonus: number,
  powerLevel: number
): { isValid: boolean; total: number; limit: number } {
  const effect = getEffectById(power.effectId);
  
  // Only validate attack-type powers
  if (!effect || effect.type !== 'attack') {
    return { isValid: true, total: 0, limit: 0 };
  }

  const total = power.ranks + attackBonus;
  const limit = 2 * powerLevel;

  return {
    isValid: total <= limit,
    total,
    limit,
  };
}

/**
 * Get the attack bonus for a power based on whether it's ranged or close
 */
export function getAttackBonusForPower(
  power: Power,
  closeCombatBonus: number,
  rangedCombatBonus: number
): number {
  // Check if power has Ranged extra
  const hasRanged = power.modifiers.some(mod => {
    const modifier = getModifierById(mod.modifierId);
    return modifier?.id === 'ranged';
  });

  return hasRanged ? rangedCombatBonus : closeCombatBonus;
}

/**
 * Calculate total power points spent on all powers
 */
export function calculateTotalPowerCost(powers: Power[]): number {
  return powers.reduce((sum, power) => {
    const cost = calculatePowerCost(power);
    return sum + cost.totalCost;
  }, 0);
}

/**
 * Check if a modifier is applicable to an effect
 */
export function isModifierApplicable(modifier: PowerModifier, effectId: string): boolean {
  if (!modifier.applicableEffects) return true;
  return modifier.applicableEffects.includes(effectId);
}

/**
 * Get all applicable modifiers for an effect
 */
export function getApplicableModifiers(effectId: string, allModifiers: PowerModifier[]): PowerModifier[] {
  return allModifiers.filter(mod => isModifierApplicable(mod, effectId));
}

/**
 * Validate that an Alternate Effect's pre-discount cost doesn't exceed parent power's cost
 */
export function validateAlternateEffect(
  alternatePower: Power,
  parentPower: Power
): { isValid: boolean; aePreDiscountCost: number; parentCost: number } {
  const aeCost = calculatePowerCost(alternatePower);
  const parentCost = calculatePowerCost(parentPower);

  return {
    isValid: aeCost.subtotalBeforeAE <= parentCost.subtotalBeforeAE,
    aePreDiscountCost: aeCost.subtotalBeforeAE,
    parentCost: parentCost.subtotalBeforeAE,
  };
}

/**
 * Get all base powers (non-AE powers) for Array dropdown
 */
export function getBasePowers(powers: Power[]): Power[] {
  return powers.filter(p => !p.isAlternateEffect);
}

/**
 * Get all Alternate Effects for a given parent power
 */
export function getAlternateEffects(powers: Power[], parentId: string): Power[] {
  return powers.filter(p => p.isAlternateEffect && p.parentId === parentId);
}
