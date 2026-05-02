import { useState, useMemo } from 'react';
import { Dumbbell, Zap, Target, TrendingUp } from 'lucide-react';
import { Power } from '../types/power';
import { 
  getMaxLift, 
  getDistancePerRound, 
  getThrowingDistance, 
  getMassOptions,
  getMassRankFromString 
} from '../utils/measurementUtils';

interface CapabilitiesPanelProps {
  baseStrength: number;
  powers: Power[];
}

export default function CapabilitiesPanel({ baseStrength, powers }: CapabilitiesPanelProps) {
  const [selectedObjectMass, setSelectedObjectMass] = useState<string>('12 lbs.');

  // Calculate total Strength (Base + Enhanced Strength powers)
  const totalStrength = useMemo(() => {
    let enhancedStrength = 0;
    
    powers.forEach(power => {
      if (power.effectId === 'enhanced-strength' || power.name.toLowerCase().includes('strength')) {
        enhancedStrength += power.ranks;
      }
    });
    
    return baseStrength + enhancedStrength;
  }, [baseStrength, powers]);

  // Find highest movement speed (Speed, Flight, Swimming, Burrowing)
  const maxMovementSpeed = useMemo(() => {
    let highestSpeed = 0;
    let speedType = 'Ground Speed';
    
    powers.forEach(power => {
      const effectId = power.effectId.toLowerCase();
      const powerName = power.name.toLowerCase();
      
      if (effectId === 'speed' || powerName.includes('speed') || powerName.includes('running')) {
        if (power.ranks > highestSpeed) {
          highestSpeed = power.ranks;
          speedType = 'Ground Speed';
        }
      } else if (effectId === 'flight' || powerName.includes('flight') || powerName.includes('fly')) {
        if (power.ranks > highestSpeed) {
          highestSpeed = power.ranks;
          speedType = 'Flight Speed';
        }
      } else if (effectId === 'swimming' || powerName.includes('swim')) {
        if (power.ranks > highestSpeed) {
          highestSpeed = power.ranks;
          speedType = 'Swimming Speed';
        }
      } else if (effectId === 'burrowing' || powerName.includes('burrow')) {
        if (power.ranks > highestSpeed) {
          highestSpeed = power.ranks;
          speedType = 'Burrowing Speed';
        }
      }
    });
    
    return { rank: highestSpeed, type: speedType };
  }, [powers]);

  // Get mass options for dropdown
  const massOptions = useMemo(() => getMassOptions(), []);

  // Calculate throwing distance
  const throwingDistance = useMemo(() => {
    const objectMassRank = getMassRankFromString(selectedObjectMass);
    return getThrowingDistance(totalStrength, objectMassRank);
  }, [totalStrength, selectedObjectMass]);

  // Get lifting capacity
  const liftingCapacity = useMemo(() => {
    return getMaxLift(totalStrength);
  }, [totalStrength]);

  // Get movement distance
  const movementDistance = useMemo(() => {
    if (maxMovementSpeed.rank === 0) return 'No enhanced movement';
    return getDistancePerRound(maxMovementSpeed.rank);
  }, [maxMovementSpeed]);

  return (
    <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#9E7FFF]/20 to-[#f472b6]/20 border-b border-[#2F2F2F] p-6">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-[#9E7FFF]" />
          <h2 className="text-2xl font-bold text-white">Capabilities Dashboard</h2>
        </div>
        <p className="text-sm text-[#A3A3A3] mt-2">
          Real-world physics translations of your character's abilities
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Lifting Capacity */}
        <div className="bg-[#171717] rounded-2xl border border-[#2F2F2F] p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-[#38bdf8]/20 to-[#10b981]/20 rounded-xl">
              <Dumbbell className="w-6 h-6 text-[#38bdf8]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">Lifting Capacity</h3>
              <div className="flex items-baseline gap-3">
                <span className="text-sm text-[#A3A3A3]">Strength Rank:</span>
                <span className="text-2xl font-bold text-[#38bdf8]">{totalStrength}</span>
                {totalStrength !== baseStrength && (
                  <span className="text-xs text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded-lg">
                    +{totalStrength - baseStrength} Enhanced
                  </span>
                )}
              </div>
              <div className="mt-3 p-4 bg-[#262626] rounded-xl border border-[#38bdf8]/30">
                <p className="text-sm text-[#A3A3A3] mb-1">Max Lifting Capacity:</p>
                <p className="text-xl font-bold text-white">{liftingCapacity}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Movement Speed */}
        <div className="bg-[#171717] rounded-2xl border border-[#2F2F2F] p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-[#f472b6]/20 to-[#9E7FFF]/20 rounded-xl">
              <Zap className="w-6 h-6 text-[#f472b6]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">Movement Speed</h3>
              {maxMovementSpeed.rank > 0 ? (
                <>
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm text-[#A3A3A3]">{maxMovementSpeed.type}:</span>
                    <span className="text-2xl font-bold text-[#f472b6]">Rank {maxMovementSpeed.rank}</span>
                  </div>
                  <div className="mt-3 p-4 bg-[#262626] rounded-xl border border-[#f472b6]/30">
                    <p className="text-sm text-[#A3A3A3] mb-1">Max Speed per Round:</p>
                    <p className="text-xl font-bold text-white">{movementDistance}</p>
                  </div>
                </>
              ) : (
                <div className="p-4 bg-[#262626] rounded-xl border border-[#2F2F2F]">
                  <p className="text-sm text-[#A3A3A3]">
                    No enhanced movement powers detected. Movement is based on base Agility.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Throwing Calculator */}
        <div className="bg-[#171717] rounded-2xl border border-[#2F2F2F] p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-[#10b981]/20 to-[#38bdf8]/20 rounded-xl">
              <Target className="w-6 h-6 text-[#10b981]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">Throwing Calculator</h3>
              <p className="text-sm text-[#A3A3A3] mb-4">
                Calculate how far you can throw objects based on their weight
              </p>

              {/* Object Weight Selector */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-[#A3A3A3]">
                  Select Object Weight:
                </label>
                <select
                  value={selectedObjectMass}
                  onChange={(e) => setSelectedObjectMass(e.target.value)}
                  className="w-full bg-[#262626] border-2 border-[#2F2F2F] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981] transition-colors"
                >
                  {massOptions.map((option) => (
                    <option key={option.rank} value={option.mass}>
                      {option.mass} (Rank {option.rank})
                    </option>
                  ))}
                </select>

                {/* Calculation Display */}
                <div className="mt-4 p-4 bg-[#262626] rounded-xl border border-[#10b981]/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#A3A3A3]">Strength Rank:</span>
                    <span className="text-lg font-bold text-[#38bdf8]">{totalStrength}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#A3A3A3]">Object Mass Rank:</span>
                    <span className="text-lg font-bold text-[#f472b6]">
                      {getMassRankFromString(selectedObjectMass)}
                    </span>
                  </div>
                  <div className="h-px bg-[#2F2F2F] my-3" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#A3A3A3]">Throwing Distance:</span>
                    <span className="text-lg font-bold text-[#10b981]">
                      {totalStrength - getMassRankFromString(selectedObjectMass) < -5 
                        ? 'Rank N/A' 
                        : `Rank ${totalStrength - getMassRankFromString(selectedObjectMass)}`
                      }
                    </span>
                  </div>
                </div>

                {/* Result Display */}
                <div className={`
                  mt-3 p-4 rounded-xl border-2 text-center
                  ${throwingDistance === 'Too Heavy to Throw'
                    ? 'bg-[#ef4444]/10 border-[#ef4444]/30'
                    : 'bg-[#10b981]/10 border-[#10b981]/30'
                  }
                `}>
                  <p className="text-sm text-[#A3A3A3] mb-1">You can throw this object:</p>
                  <p className={`
                    text-2xl font-bold
                    ${throwingDistance === 'Too Heavy to Throw' ? 'text-[#ef4444]' : 'text-white'}
                  `}>
                    {throwingDistance}
                  </p>
                </div>
              </div>

              {/* Formula Explanation */}
              <div className="mt-4 p-3 bg-[#262626] rounded-lg border border-[#2F2F2F]">
                <p className="text-xs text-[#A3A3A3] text-center">
                  <strong className="text-white">Formula:</strong> Throwing Distance Rank = Strength Rank - Object Mass Rank
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Physics Note */}
        <div className="p-4 bg-gradient-to-r from-[#9E7FFF]/10 to-[#f472b6]/10 rounded-xl border border-[#9E7FFF]/30">
          <p className="text-xs text-[#A3A3A3] text-center">
            <strong className="text-white">Note:</strong> All measurements are based on M&M 3e Hero's Handbook rules. 
            Distances represent movement per round (6 seconds). Lifting capacity assumes overhead press.
          </p>
        </div>
      </div>
    </div>
  );
}
