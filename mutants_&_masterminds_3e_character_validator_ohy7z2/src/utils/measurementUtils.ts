import measurementsData from '../data/measurements.json';

export type MeasurementType = 'mass' | 'time' | 'distance' | 'volume';

interface MeasurementRank {
  rank: number;
  mass: string;
  time: string;
  distance: string;
  volume: string;
}

/**
 * Get the measurement value for a given rank and type
 * @param rank - The rank value (-5 to 20+)
 * @param type - The measurement type (mass, time, distance, volume)
 * @returns The measurement string (e.g., "900 feet / 1/5 mile")
 */
export function getMeasurement(rank: number, type: MeasurementType): string {
  // Handle cosmic/immeasurable ranks
  if (rank > 20) {
    return 'Cosmic/Immeasurable';
  }

  // Handle ranks below minimum
  if (rank < -5) {
    return 'Negligible';
  }

  // Find the matching rank in the data
  const measurement = measurementsData.ranks.find(
    (r: MeasurementRank) => r.rank === rank
  );

  if (!measurement) {
    return 'Unknown';
  }

  return measurement[type];
}

/**
 * Get a formatted display string for a power with its measurement
 * @param powerName - Name of the power
 * @param rank - The rank value
 * @param measurementType - The measurement type to display
 * @returns Formatted string (e.g., "Flight 5 (900 feet / 1/5 mile)")
 */
export function formatPowerWithMeasurement(
  powerName: string,
  rank: number,
  measurementType: MeasurementType
): string {
  const measurement = getMeasurement(rank, measurementType);
  return `${powerName} ${rank} (${measurement})`;
}

/**
 * Determine which measurement type to use for a given power effect
 * @param effectId - The power effect ID
 * @returns The appropriate measurement type or null if not applicable
 */
export function getMeasurementTypeForEffect(effectId: string): MeasurementType | null {
  const movementPowers = ['flight', 'speed', 'swimming', 'burrowing', 'leaping'];
  const strengthPowers = ['enhanced-strength', 'move-object'];
  const teleportPowers = ['teleport'];
  const timePowers = ['quickness'];

  if (movementPowers.includes(effectId)) {
    return 'distance';
  }

  if (strengthPowers.includes(effectId)) {
    return 'mass';
  }

  if (teleportPowers.includes(effectId)) {
    return 'distance';
  }

  if (timePowers.includes(effectId)) {
    return 'time';
  }

  return null;
}

/**
 * Get all measurements for a given rank
 * @param rank - The rank value
 * @returns Object with all measurement types
 */
export function getAllMeasurements(rank: number): {
  mass: string;
  time: string;
  distance: string;
  volume: string;
} | null {
  if (rank > 20) {
    return {
      mass: 'Cosmic/Immeasurable',
      time: 'Cosmic/Immeasurable',
      distance: 'Cosmic/Immeasurable',
      volume: 'Cosmic/Immeasurable',
    };
  }

  if (rank < -5) {
    return {
      mass: 'Negligible',
      time: 'Negligible',
      distance: 'Negligible',
      volume: 'Negligible',
    };
  }

  const measurement = measurementsData.ranks.find(
    (r: MeasurementRank) => r.rank === rank
  );

  if (!measurement) {
    return null;
  }

  return {
    mass: measurement.mass,
    time: measurement.time,
    distance: measurement.distance,
    volume: measurement.volume,
  };
}

/**
 * Get the distance a character can move per round at a given speed rank
 * @param speedRank - The speed rank value
 * @returns Distance string (e.g., "900 feet / 1/5 mile")
 */
export function getDistancePerRound(speedRank: number): string {
  return getMeasurement(speedRank, 'distance');
}

/**
 * Get the maximum mass a character can lift at a given strength rank
 * @param strengthRank - The strength rank value
 * @returns Mass string (e.g., "25 tons")
 */
export function getMaxLift(strengthRank: number): string {
  return getMeasurement(strengthRank, 'mass');
}

/**
 * Calculate how far a character can throw an object
 * Formula: Throwing Distance Rank = Strength Rank - Object Mass Rank
 * @param strengthRank - The character's total strength rank
 * @param objectMassRank - The rank of the object's mass
 * @returns Distance string for throwing distance
 */
export function getThrowingDistance(strengthRank: number, objectMassRank: number): string {
  const throwingDistanceRank = strengthRank - objectMassRank;
  
  // Can't throw if object is too heavy
  if (throwingDistanceRank < -5) {
    return 'Too Heavy to Throw';
  }
  
  return getMeasurement(throwingDistanceRank, 'distance');
}

/**
 * Get all mass options from the measurements table for dropdown selection
 * @returns Array of objects with mass string and corresponding rank
 */
export function getMassOptions(): Array<{ rank: number; mass: string }> {
  return measurementsData.ranks.map((r: MeasurementRank) => ({
    rank: r.rank,
    mass: r.mass,
  }));
}

/**
 * Find the mass rank for a given mass string
 * @param massString - The mass string to look up
 * @returns The corresponding rank, or 0 if not found
 */
export function getMassRankFromString(massString: string): number {
  const measurement = measurementsData.ranks.find(
    (r: MeasurementRank) => r.mass === massString
  );
  return measurement?.rank ?? 0;
}
