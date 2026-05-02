import { useState, useMemo } from 'react';
import { Shield, AlertTriangle, CheckCircle2, Save, Zap, User, Ruler } from 'lucide-react';
import { validateDefenses } from '../utils/validation';
import { saveCharacter } from '../utils/database';
import { Character, Ability, SelectedAdvantage, SkillRank } from '../types/character';
import { Power } from '../types/power';
import AbilitySection from './AbilitySection';
import AdvantageSection from './AdvantageSection';
import SkillSection from './SkillSection';
import PowerSection from './PowerSection';
import PowerPointTracker from './PowerPointTracker';
import MeasurementsTable from './MeasurementsTable';
import CapabilitiesPanel from './CapabilitiesPanel';
import CharacterHeader from './CharacterHeader';
import { ADVANTAGES } from '../data/advantages';
import { calculateTotalPowerCost } from '../utils/powerUtils';

const ABILITIES: Ability[] = [
  { id: 'strength', name: 'Strength', linkedDefenses: [] },
  { id: 'stamina', name: 'Stamina', linkedDefenses: ['toughness', 'fortitude'] },
  { id: 'agility', name: 'Agility', linkedDefenses: ['dodge'] },
  { id: 'dexterity', name: 'Dexterity', linkedDefenses: [] },
  { id: 'fighting', name: 'Fighting', linkedDefenses: ['parry'] },
  { id: 'intellect', name: 'Intellect', linkedDefenses: [] },
  { id: 'awareness', name: 'Awareness', linkedDefenses: ['will'] },
  { id: 'presence', name: 'Presence', linkedDefenses: [] },
];

export default function CharacterValidator() {
  const [characterName, setCharacterName] = useState('');
  const [powerLevel, setPowerLevel] = useState(10);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [saveMessage, setSaveMessage] = useState('');
  const [showMeasurements, setShowMeasurements] = useState(false);

  // Abilities state
  const [abilityRanks, setAbilityRanks] = useState<Record<string, number>>({
    strength: 0,
    stamina: 0,
    agility: 0,
    dexterity: 0,
    fighting: 0,
    intellect: 0,
    awareness: 0,
    presence: 0,
  });

  // Defense state - split into base (from abilities) and additional ranks
  const [additionalDefenseRanks, setAdditionalDefenseRanks] = useState({
    dodge: 0,
    parry: 0,
    fortitude: 0,
    toughness: 0,
    will: 0,
  });

  // Advantages state
  const [selectedAdvantages, setSelectedAdvantages] = useState<SelectedAdvantage[]>([]);

  // Skills state
  const [skillRanks, setSkillRanks] = useState<SkillRank[]>([]);

  // Powers state
  const [powers, setPowers] = useState<Power[]>([]);

  // GLOBAL POWER POINT CALCULATION
  const totalPointsSpent = useMemo(() => {
    // 1. Abilities Cost: Sum of all ability ranks * 2 PP
    const abilitiesCost = Object.values(abilityRanks).reduce((sum, rank) => sum + (rank * 2), 0);

    // 2. Defenses Cost: Sum of manually purchased defense ranks * 1 PP
    const defensesCost = Object.values(additionalDefenseRanks).reduce((sum, rank) => sum + rank, 0);

    // 3. Skills Cost: Sum of all skill ranks / 2 (1 PP per 2 skill ranks)
    const skillsCost = skillRanks.reduce((sum, sr) => sum + ((sr.ranks || 0) * 0.5), 0);

    // 4. Advantages Cost: Sum of all advantage ranks * 1 PP (with special cases)
    const advantagesCost = selectedAdvantages.reduce((sum, sel) => {
      if (!sel || !sel.advantageId) return sum;
      
      const advantage = ADVANTAGES.find(adv => adv.id === sel.advantageId);
      if (!advantage) return sum;
      
      // Special cases: Minion (15 PP/rank), Sidekick (5 PP/rank)
      if (advantage.id === 'minion') return sum + ((sel.ranks || 0) * 15);
      if (advantage.id === 'sidekick') return sum + ((sel.ranks || 0) * 5);
      
      // Standard: 1 PP per rank
      return sum + (sel.ranks || 0);
    }, 0);

    // 5. Powers Cost: Use existing calculateTotalPowerCost() function
    const powersCost = calculateTotalPowerCost(powers);

    // Return total
    return abilitiesCost + defensesCost + skillsCost + advantagesCost + powersCost;
  }, [abilityRanks, additionalDefenseRanks, skillRanks, selectedAdvantages, powers]);

  // Calculate total allowed (15 PP per PL)
  const totalAllowed = powerLevel * 15;

  // Calculate base defenses from abilities
  const baseDefenses = useMemo(() => {
    return {
      dodge: abilityRanks.agility || 0,
      parry: abilityRanks.fighting || 0,
      fortitude: abilityRanks.stamina || 0,
      toughness: abilityRanks.stamina || 0,
      will: abilityRanks.awareness || 0,
    };
  }, [abilityRanks]);

  // Calculate total defenses (base + additional ranks)
  const totalDefenses = useMemo(() => {
    return {
      dodge: (baseDefenses.dodge || 0) + (additionalDefenseRanks.dodge || 0),
      parry: (baseDefenses.parry || 0) + (additionalDefenseRanks.parry || 0),
      fortitude: (baseDefenses.fortitude || 0) + (additionalDefenseRanks.fortitude || 0),
      toughness: (baseDefenses.toughness || 0) + (additionalDefenseRanks.toughness || 0),
      will: (baseDefenses.will || 0) + (additionalDefenseRanks.will || 0),
    };
  }, [baseDefenses, additionalDefenseRanks]);

  // Calculate advantage defense bonuses
  const advantageDefenseBonuses = useMemo(() => {
    const bonuses = {
      dodge: 0,
      parry: 0,
      fortitude: 0,
      toughness: 0,
      will: 0,
    };

    if (!selectedAdvantages || selectedAdvantages.length === 0) {
      return bonuses;
    }

    selectedAdvantages.forEach((selected) => {
      if (!selected || !selected.advantageId) return;
      
      const advantage = ADVANTAGES.find(adv => adv.id === selected.advantageId);
      if (advantage?.defenseBonus) {
        const defense = advantage.defenseBonus.defense;
        bonuses[defense] += advantage.defenseBonus.perRank * (selected.ranks || 0);
      }
    });

    return bonuses;
  }, [selectedAdvantages]);

  // Calculate advantage skill bonuses
  const advantageSkillBonuses = useMemo(() => {
    const bonuses: Record<string, number> = {};

    if (!selectedAdvantages || selectedAdvantages.length === 0) {
      return bonuses;
    }

    selectedAdvantages.forEach((selected) => {
      if (!selected || !selected.advantageId) return;
      
      const advantage = ADVANTAGES.find(adv => adv.id === selected.advantageId);
      
      if (advantage?.skillBonus) {
        const skillId = advantage.skillBonus.skill;
        const bonus = advantage.skillBonus.perRank * (selected.ranks || 0);
        bonuses[skillId] = (bonuses[skillId] || 0) + bonus;
      }

      if (advantage?.id === 'attractive') {
        bonuses['deception'] = (bonuses['deception'] || 0) + 2;
        bonuses['persuasion'] = (bonuses['persuasion'] || 0) + 2;
      }
    });

    return bonuses;
  }, [selectedAdvantages]);

  // Calculate final defenses (base + additional + advantages)
  const finalDefenses = useMemo(() => {
    return {
      dodge: (totalDefenses.dodge || 0) + (advantageDefenseBonuses.dodge || 0),
      parry: (totalDefenses.parry || 0) + (advantageDefenseBonuses.parry || 0),
      fortitude: (totalDefenses.fortitude || 0) + (advantageDefenseBonuses.fortitude || 0),
      toughness: (totalDefenses.toughness || 0) + (advantageDefenseBonuses.toughness || 0),
      will: (totalDefenses.will || 0) + (advantageDefenseBonuses.will || 0),
    };
  }, [totalDefenses, advantageDefenseBonuses]);

  // Calculate individual costs for PowerPointTracker
  const abilitiesTotalCost = useMemo(() => {
    return Object.values(abilityRanks).reduce((sum, rank) => sum + (rank * 2), 0);
  }, [abilityRanks]);

  const defensesTotalCost = useMemo(() => {
    return Object.values(additionalDefenseRanks).reduce((sum, rank) => sum + rank, 0);
  }, [additionalDefenseRanks]);

  const advantagesTotalCost = useMemo(() => {
    if (!selectedAdvantages || selectedAdvantages.length === 0) return 0;

    return selectedAdvantages.reduce((sum, sel) => {
      if (!sel || !sel.advantageId) return sum;
      
      const advantage = ADVANTAGES.find(adv => adv.id === sel.advantageId);
      if (!advantage) return sum;
      
      if (advantage.id === 'minion') return sum + ((sel.ranks || 0) * 15);
      if (advantage.id === 'sidekick') return sum + ((sel.ranks || 0) * 5);
      
      return sum + (sel.ranks || 0);
    }, 0);
  }, [selectedAdvantages]);

  const skillsTotalCost = useMemo(() => {
    if (!skillRanks || skillRanks.length === 0) return 0;
    return skillRanks.reduce((sum, sr) => sum + ((sr.ranks || 0) * 0.5), 0);
  }, [skillRanks]);

  const powersTotalCost = useMemo(() => {
    return calculateTotalPowerCost(powers);
  }, [powers]);

  const validation = useMemo(
    () => validateDefenses(finalDefenses, powerLevel),
    [finalDefenses, powerLevel]
  );

  const handleSave = async () => {
    if (!characterName.trim()) {
      setSaveStatus('error');
      setSaveMessage('Please enter a character name');
      setTimeout(() => setSaveStatus('idle'), 3000);
      return;
    }

    setSaveStatus('saving');

    const character: Character = {
      name: characterName,
      power_level: powerLevel,
      strength: abilityRanks.strength || 0,
      stamina: abilityRanks.stamina || 0,
      agility: abilityRanks.agility || 0,
      dexterity: abilityRanks.dexterity || 0,
      fighting: abilityRanks.fighting || 0,
      intellect: abilityRanks.intellect || 0,
      awareness: abilityRanks.awareness || 0,
      presence: abilityRanks.presence || 0,
      dodge: finalDefenses.dodge || 0,
      parry: finalDefenses.parry || 0,
      fortitude: finalDefenses.fortitude || 0,
      toughness: finalDefenses.toughness || 0,
      will: finalDefenses.will || 0,
      dodge_ranks: additionalDefenseRanks.dodge || 0,
      parry_ranks: additionalDefenseRanks.parry || 0,
      fortitude_ranks: additionalDefenseRanks.fortitude || 0,
      toughness_ranks: additionalDefenseRanks.toughness || 0,
      will_ranks: additionalDefenseRanks.will || 0,
      advantages: selectedAdvantages || [],
      skill_ranks: skillRanks || [],
      is_valid: validation.isValid,
    };

    const result = await saveCharacter(character);

    if (result.success) {
      setSaveStatus('success');
      setSaveMessage('Character saved successfully!');
    } else {
      setSaveStatus('error');
      setSaveMessage(result.error || 'Failed to save character');
    }

    setTimeout(() => setSaveStatus('idle'), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#171717] via-[#1a1a1a] to-[#171717] p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Global Header with Persistent PP Tracking */}
        <CharacterHeader
          characterName={characterName}
          onCharacterNameChange={setCharacterName}
          powerLevel={powerLevel}
          onPowerLevelChange={setPowerLevel}
          totalPointsSpent={totalPointsSpent}
          totalAllowed={totalAllowed}
          onShowMeasurements={() => setShowMeasurements(true)}
        />

        {/* Power Point Tracker */}
        <PowerPointTracker
          powerLevel={powerLevel}
          abilityRanks={abilityRanks}
          additionalDefenseRanks={additionalDefenseRanks}
          advantagesTotalCost={advantagesTotalCost}
          skillsTotalCost={skillsTotalCost}
          powersTotalCost={powersTotalCost}
        />

        {/* Three-Column Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          <AbilitySection
            abilities={ABILITIES}
            abilityRanks={abilityRanks}
            onAbilityChange={setAbilityRanks}
            baseDefenses={baseDefenses}
            additionalDefenseRanks={additionalDefenseRanks}
            onAdditionalDefenseChange={setAdditionalDefenseRanks}
            totalDefenses={totalDefenses}
            powerLevel={powerLevel}
            advantageDefenseBonuses={advantageDefenseBonuses}
          />

          <AdvantageSection
            selectedAdvantages={selectedAdvantages}
            onAdvantagesChange={setSelectedAdvantages}
            powerLevel={powerLevel}
          />

          <SkillSection
            skillRanks={skillRanks}
            onSkillRanksChange={setSkillRanks}
            abilityRanks={abilityRanks}
            powerLevel={powerLevel}
            advantageSkillBonuses={advantageSkillBonuses}
          />
        </div>

        {/* Powers Section */}
        <PowerSection
          powers={powers}
          onPowersChange={setPowers}
          abilityRanks={abilityRanks}
          skillRanks={skillRanks}
          powerLevel={powerLevel}
        />

        {/* Capabilities Dashboard */}
        <CapabilitiesPanel
          baseStrength={abilityRanks.strength || 0}
          powers={powers}
        />

        {/* Validation Results */}
        <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
          <div className={`p-8 border-b border-[#2F2F2F] ${
            validation.isValid 
              ? 'bg-gradient-to-r from-[#10b981]/10 to-[#38bdf8]/10' 
              : 'bg-gradient-to-r from-[#ef4444]/10 to-[#f59e0b]/10'
          }`}>
            <div className="flex items-center gap-4">
              {validation.isValid ? (
                <CheckCircle2 className="w-8 h-8 text-[#10b981]" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-[#ef4444]" />
              )}
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  {validation.isValid ? 'Valid Character' : 'Invalid Character'}
                </h2>
                <p className="text-[#A3A3A3]">
                  {validation.isValid 
                    ? 'All defense pairs are within Power Level limits' 
                    : 'Some defense pairs exceed Power Level limits'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {validation.violations.length > 0 ? (
              <div className="space-y-4">
                {validation.violations.map((violation, index) => (
                  <div
                    key={index}
                    className="bg-[#171717] border-2 border-[#ef4444]/30 rounded-xl p-4"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#ef4444] flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-white font-semibold mb-1">
                          {violation.defenseA} + {violation.defenseB}
                        </p>
                        <p className="text-sm text-[#A3A3A3]">
                          Total: <span className="text-[#ef4444] font-semibold">{violation.sum}</span>
                          {' '}/{' '}
                          Limit: <span className="text-[#10b981] font-semibold">{violation.limit}</span>
                          {' '}(Over by {violation.sum - violation.limit})
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#171717] border-2 border-[#10b981]/30 rounded-xl p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#10b981] mx-auto mb-3" />
                <p className="text-white font-semibold mb-1">All Checks Passed!</p>
                <p className="text-sm text-[#A3A3A3]">
                  Your character meets all Power Level {powerLevel} requirements
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-center pb-8">
          <button
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className={`
              group relative px-8 py-4 rounded-2xl font-bold text-lg
              transition-all duration-300 transform hover:scale-105
              ${saveStatus === 'saving' 
                ? 'bg-[#A3A3A3] cursor-not-allowed' 
                : saveStatus === 'success'
                ? 'bg-gradient-to-r from-[#10b981] to-[#38bdf8]'
                : saveStatus === 'error'
                ? 'bg-gradient-to-r from-[#ef4444] to-[#f59e0b]'
                : 'bg-gradient-to-r from-[#9E7FFF] to-[#f472b6] hover:shadow-2xl hover:shadow-[#9E7FFF]/50'
              }
            `}
          >
            <span className="flex items-center gap-3 text-white">
              {saveStatus === 'saving' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : saveStatus === 'success' ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  {saveMessage}
                </>
              ) : saveStatus === 'error' ? (
                <>
                  <AlertTriangle className="w-5 h-5" />
                  {saveMessage}
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Save Character
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Measurements Table Modal */}
      {showMeasurements && (
        <MeasurementsTable onClose={() => setShowMeasurements(false)} />
      )}
    </div>
  );
}
