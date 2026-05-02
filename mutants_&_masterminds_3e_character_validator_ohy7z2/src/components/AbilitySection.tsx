import { useMemo } from 'react';
import { TrendingUp, Shield, AlertTriangle } from 'lucide-react';
import { Ability } from '../types/character';

interface AbilitySectionProps {
  abilities: Ability[];
  abilityRanks: Record<string, number>;
  onAbilityChange: (ranks: Record<string, number>) => void;
  baseDefenses: Record<string, number>;
  additionalDefenseRanks: Record<string, number>;
  onAdditionalDefenseChange: (ranks: Record<string, number>) => void;
  totalDefenses: Record<string, number>;
  powerLevel: number;
  advantageDefenseBonuses: Record<string, number>; // NEW
}

export default function AbilitySection({
  abilities,
  abilityRanks,
  onAbilityChange,
  baseDefenses,
  additionalDefenseRanks,
  onAdditionalDefenseChange,
  totalDefenses,
  powerLevel,
  advantageDefenseBonuses, // NEW
}: AbilitySectionProps) {
  const handleAbilityChange = (abilityId: string, value: number) => {
    onAbilityChange({
      ...abilityRanks,
      [abilityId]: Math.max(0, Math.min(20, value)),
    });
  };

  const handleDefenseChange = (defense: string, value: number) => {
    onAdditionalDefenseChange({
      ...additionalDefenseRanks,
      [defense]: Math.max(0, value),
    });
  };

  // Calculate final defenses with advantage bonuses
  const finalDefenses = useMemo(() => {
    return {
      dodge: totalDefenses.dodge + (advantageDefenseBonuses.dodge || 0),
      parry: totalDefenses.parry + (advantageDefenseBonuses.parry || 0),
      fortitude: totalDefenses.fortitude + (advantageDefenseBonuses.fortitude || 0),
      toughness: totalDefenses.toughness + (advantageDefenseBonuses.toughness || 0),
      will: totalDefenses.will + (advantageDefenseBonuses.will || 0),
    };
  }, [totalDefenses, advantageDefenseBonuses]);

  // Check PL violations with advantage bonuses
  const plViolations = useMemo(() => {
    const limit = powerLevel * 2;
    return {
      dodge: finalDefenses.dodge + finalDefenses.toughness > limit,
      parry: finalDefenses.parry + finalDefenses.toughness > limit,
      fortitude: finalDefenses.fortitude + finalDefenses.will > limit,
      toughness: 
        (finalDefenses.dodge + finalDefenses.toughness > limit) ||
        (finalDefenses.parry + finalDefenses.toughness > limit),
      will: finalDefenses.fortitude + finalDefenses.will > limit,
    };
  }, [finalDefenses, powerLevel]);

  const defenseStats = [
    { 
      id: 'dodge', 
      name: 'Dodge', 
      base: baseDefenses.dodge,
      additional: additionalDefenseRanks.dodge,
      advantageBonus: advantageDefenseBonuses.dodge || 0,
      total: finalDefenses.dodge,
      violated: plViolations.dodge,
    },
    { 
      id: 'parry', 
      name: 'Parry', 
      base: baseDefenses.parry,
      additional: additionalDefenseRanks.parry,
      advantageBonus: advantageDefenseBonuses.parry || 0,
      total: finalDefenses.parry,
      violated: plViolations.parry,
    },
    { 
      id: 'fortitude', 
      name: 'Fortitude', 
      base: baseDefenses.fortitude,
      additional: additionalDefenseRanks.fortitude,
      advantageBonus: advantageDefenseBonuses.fortitude || 0,
      total: finalDefenses.fortitude,
      violated: plViolations.fortitude,
    },
    { 
      id: 'toughness', 
      name: 'Toughness', 
      base: baseDefenses.toughness,
      additional: additionalDefenseRanks.toughness,
      advantageBonus: advantageDefenseBonuses.toughness || 0,
      total: finalDefenses.toughness,
      violated: plViolations.toughness,
    },
    { 
      id: 'will', 
      name: 'Will', 
      base: baseDefenses.will,
      additional: additionalDefenseRanks.will,
      advantageBonus: advantageDefenseBonuses.will || 0,
      total: finalDefenses.will,
      violated: plViolations.will,
    },
  ];

  return (
    <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
      {/* Abilities Header */}
      <div className="bg-gradient-to-r from-[#38bdf8]/10 to-[#9E7FFF]/10 border-b border-[#2F2F2F] p-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-[#38bdf8]" />
          Abilities
        </h2>
        <p className="text-sm text-[#A3A3A3] mt-2">
          Each rank costs 2 PP • Abilities auto-increase linked defenses
        </p>
      </div>

      {/* Abilities Grid */}
      <div className="p-8 border-b border-[#2F2F2F]">
        <div className="grid md:grid-cols-2 gap-4">
          {abilities.map((ability) => (
            <div
              key={ability.id}
              className="bg-[#171717] border-2 border-[#2F2F2F] rounded-xl p-4 hover:border-[#38bdf8]/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <label className="font-semibold text-white">{ability.name}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={abilityRanks[ability.id]}
                    onChange={(e) => handleAbilityChange(ability.id, parseInt(e.target.value) || 0)}
                    className="w-20 bg-[#262626] border-2 border-[#2F2F2F] rounded-lg px-3 py-2 text-white text-center font-semibold focus:outline-none focus:border-[#38bdf8] transition-colors"
                  />
                  <span className="text-sm text-[#A3A3A3]">/ 20</span>
                </div>
              </div>
              {ability.linkedDefenses.length > 0 && (
                <div className="text-xs text-[#38bdf8] flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Increases: {ability.linkedDefenses.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Defenses Header */}
      <div className="bg-gradient-to-r from-[#f472b6]/10 to-[#9E7FFF]/10 border-b border-[#2F2F2F] p-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <Shield className="w-6 h-6 text-[#f472b6]" />
          Defenses
        </h2>
        <p className="text-sm text-[#A3A3A3] mt-2">
          Base (from abilities) + Additional Ranks (1 PP each) + Advantage Bonuses
        </p>
      </div>

      {/* Defenses Grid */}
      <div className="p-8">
        <div className="space-y-4">
          {defenseStats.map((defense) => (
            <div
              key={defense.id}
              className={`bg-[#171717] border-2 rounded-xl p-4 transition-all ${
                defense.violated
                  ? 'border-[#ef4444] bg-[#ef4444]/5 shadow-lg shadow-[#ef4444]/20'
                  : 'border-[#2F2F2F] hover:border-[#f472b6]/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <label className={`font-semibold ${
                    defense.violated ? 'text-[#ef4444]' : 'text-white'
                  }`}>
                    {defense.name}
                  </label>
                  {defense.violated && (
                    <div className="flex items-center gap-1 text-xs text-[#ef4444] bg-[#ef4444]/10 px-2 py-1 rounded-lg">
                      <AlertTriangle className="w-3 h-3" />
                      PL Cap Exceeded
                    </div>
                  )}
                </div>
                <div className={`text-3xl font-bold ${
                  defense.violated ? 'text-[#ef4444]' : 'text-[#f472b6]'
                }`}>
                  {defense.total}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-sm">
                <div className="bg-[#262626] rounded-lg p-3 text-center">
                  <div className="text-[#A3A3A3] mb-1">Base</div>
                  <div className="text-white font-semibold">{defense.base}</div>
                </div>
                <div className="bg-[#262626] rounded-lg p-3">
                  <div className="text-[#A3A3A3] mb-1 text-center">Additional</div>
                  <input
                    type="number"
                    min="0"
                    value={defense.additional}
                    onChange={(e) => handleDefenseChange(defense.id, parseInt(e.target.value) || 0)}
                    className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-lg px-2 py-1 text-white text-center font-semibold focus:outline-none focus:border-[#f472b6] transition-colors"
                  />
                </div>
                <div className={`rounded-lg p-3 text-center ${
                  defense.advantageBonus > 0 
                    ? 'bg-[#9E7FFF]/10 border border-[#9E7FFF]/30' 
                    : 'bg-[#262626]'
                }`}>
                  <div className="text-[#A3A3A3] mb-1">Advantages</div>
                  <div className={`font-semibold ${
                    defense.advantageBonus > 0 ? 'text-[#9E7FFF]' : 'text-white'
                  }`}>
                    +{defense.advantageBonus}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
