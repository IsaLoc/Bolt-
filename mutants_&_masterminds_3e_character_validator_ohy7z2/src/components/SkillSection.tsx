import { useMemo, useState } from 'react';
import { BookOpen, TrendingUp, AlertTriangle, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { Skill, SkillRank } from '../types/character';
import { SKILLS, getSkillsByAbility } from '../data/skillsData';

interface SkillSectionProps {
  skillRanks: SkillRank[];
  onSkillRanksChange: (ranks: SkillRank[]) => void;
  abilityRanks: Record<string, number>;
  powerLevel: number;
  advantageSkillBonuses: Record<string, number>; // skill ID -> bonus
}

export default function SkillSection({
  skillRanks,
  onSkillRanksChange,
  abilityRanks,
  powerLevel,
  advantageSkillBonuses,
}: SkillSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(['agility', 'strength', 'fighting', 'awareness', 'intellect', 'presence', 'dexterity'])
  );

  // Get skill ranks for a specific skill
  const getSkillRank = (skillId: string): number => {
    return skillRanks.find(sr => sr.skillId === skillId)?.ranks || 0;
  };

  // Calculate total bonus for a skill
  const calculateTotalBonus = (skill: Skill): number => {
    const abilityBonus = abilityRanks[skill.linkedAbility] || 0;
    const skillRank = getSkillRank(skill.id);
    const advantageBonus = advantageSkillBonuses[skill.id] || 0;
    return abilityBonus + skillRank + advantageBonus;
  };

  // Check if skill exceeds PL+10 cap
  const isSkillCapped = (skill: Skill): boolean => {
    const totalBonus = calculateTotalBonus(skill);
    return totalBonus > powerLevel + 10;
  };

  // Calculate total PP cost for all skills (strict 0.5 PP increments)
  const totalSkillCost = useMemo(() => {
    return skillRanks.reduce((sum, sr) => {
      // 1 PP per 2 ranks = 0.5 PP per rank
      return sum + (sr.ranks * 0.5);
    }, 0);
  }, [skillRanks]);

  // Handle skill rank change
  const handleSkillRankChange = (skillId: string, newRanks: number) => {
    const clampedRanks = Math.max(0, newRanks);
    
    const existingIndex = skillRanks.findIndex(sr => sr.skillId === skillId);
    
    if (clampedRanks === 0) {
      // Remove skill if ranks are 0
      if (existingIndex !== -1) {
        onSkillRanksChange(skillRanks.filter(sr => sr.skillId !== skillId));
      }
    } else {
      // Update or add skill
      if (existingIndex !== -1) {
        const updated = [...skillRanks];
        updated[existingIndex] = { skillId, ranks: clampedRanks };
        onSkillRanksChange(updated);
      } else {
        onSkillRanksChange([...skillRanks, { skillId, ranks: clampedRanks }]);
      }
    }
  };

  // Filter skills by search term
  const filteredSkills = useMemo(() => {
    if (!searchTerm) return SKILLS;
    
    const term = searchTerm.toLowerCase();
    return SKILLS.filter(skill => 
      skill.name.toLowerCase().includes(term) ||
      skill.description.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  // Group skills by ability
  const skillsByAbility = useMemo(() => {
    const grouped: Record<string, Skill[]> = {
      agility: [],
      strength: [],
      fighting: [],
      dexterity: [],
      awareness: [],
      intellect: [],
      presence: [],
    };

    filteredSkills.forEach(skill => {
      if (grouped[skill.linkedAbility]) {
        grouped[skill.linkedAbility].push(skill);
      }
    });

    return grouped;
  }, [filteredSkills]);

  const toggleCategory = (ability: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(ability)) {
      newExpanded.delete(ability);
    } else {
      newExpanded.add(ability);
    }
    setExpandedCategories(newExpanded);
  };

  const abilityLabels: Record<string, string> = {
    agility: 'Agility',
    strength: 'Strength',
    fighting: 'Fighting',
    dexterity: 'Dexterity',
    awareness: 'Awareness',
    intellect: 'Intellect',
    presence: 'Presence',
  };

  const abilityColors: Record<string, string> = {
    agility: 'from-[#38bdf8]/10 to-[#0ea5e9]/10',
    strength: 'from-[#ef4444]/10 to-[#dc2626]/10',
    fighting: 'from-[#f59e0b]/10 to-[#d97706]/10',
    dexterity: 'from-[#10b981]/10 to-[#059669]/10',
    awareness: 'from-[#8b5cf6]/10 to-[#7c3aed]/10',
    intellect: 'from-[#06b6d4]/10 to-[#0891b2]/10',
    presence: 'from-[#f472b6]/10 to-[#ec4899]/10',
  };

  return (
    <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#38bdf8]/10 to-[#9E7FFF]/10 border-b border-[#2F2F2F] p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-[#38bdf8]" />
            Skills
          </h2>
          <div className="text-right">
            <div className="text-sm text-[#A3A3A3]">Total Cost</div>
            <div className="text-2xl font-bold text-[#38bdf8]">{totalSkillCost.toFixed(1)} PP</div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-[#A3A3A3]">
            Cost: 1 PP per 2 ranks (0.5 PP increments) • Cap: PL + 10 ({powerLevel + 10})
          </p>
          <p className="text-xs text-[#A3A3A3]/70">
            Total Bonus = Ability Rank + Skill Ranks + Advantage Bonuses
          </p>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A3A3A3]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search skills..."
              className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-[#A3A3A3]/50 focus:outline-none focus:border-[#38bdf8] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Skills by Ability */}
      <div className="p-8 space-y-4">
        {Object.entries(skillsByAbility).map(([ability, skills]) => {
          if (skills.length === 0) return null;

          const isExpanded = expandedCategories.has(ability);
          const abilityRank = abilityRanks[ability] || 0;

          return (
            <div key={ability} className="bg-[#171717] rounded-2xl overflow-hidden border-2 border-[#2F2F2F]">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(ability)}
                className={`w-full p-4 flex items-center justify-between bg-gradient-to-r ${abilityColors[ability]} hover:opacity-80 transition-opacity`}
              >
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-white" />
                  <span className="font-bold text-white">{abilityLabels[ability]}</span>
                  <span className="text-sm text-[#A3A3A3]">
                    ({skills.length} skill{skills.length !== 1 ? 's' : ''})
                  </span>
                  <span className="text-sm font-semibold text-white bg-white/10 px-2 py-1 rounded-lg">
                    Base: +{abilityRank}
                  </span>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-white" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-white" />
                )}
              </button>

              {/* Skills List */}
              {isExpanded && (
                <div className="p-4 space-y-3">
                  {skills.map(skill => {
                    const skillRank = getSkillRank(skill.id);
                    const totalBonus = calculateTotalBonus(skill);
                    const isCapped = isSkillCapped(skill);
                    const advantageBonus = advantageSkillBonuses[skill.id] || 0;
                    const cost = skillRank * 0.5;

                    return (
                      <div
                        key={skill.id}
                        className={`bg-[#262626] rounded-xl p-4 border-2 transition-all ${
                          isCapped
                            ? 'border-[#ef4444] bg-[#ef4444]/5 shadow-lg shadow-[#ef4444]/20'
                            : 'border-[#2F2F2F] hover:border-[#38bdf8]/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className={`font-semibold ${isCapped ? 'text-[#ef4444]' : 'text-white'}`}>
                                {skill.name}
                              </h4>
                              {isCapped && (
                                <div className="flex items-center gap-1 text-xs text-[#ef4444] bg-[#ef4444]/10 px-2 py-1 rounded-lg">
                                  <AlertTriangle className="w-3 h-3" />
                                  Exceeds PL+10
                                </div>
                              )}
                            </div>
                            <p className="text-xs text-[#A3A3A3]">{skill.description}</p>
                          </div>

                          <div className={`text-3xl font-bold ${isCapped ? 'text-[#ef4444]' : 'text-[#38bdf8]'}`}>
                            +{totalBonus}
                          </div>
                        </div>

                        {/* Breakdown */}
                        <div className="grid grid-cols-4 gap-2 mb-3">
                          <div className="bg-[#171717] rounded-lg p-2 text-center">
                            <div className="text-xs text-[#A3A3A3] mb-1">Ability</div>
                            <div className="text-sm font-semibold text-white">+{abilityRank}</div>
                          </div>
                          <div className="bg-[#171717] rounded-lg p-2">
                            <div className="text-xs text-[#A3A3A3] mb-1 text-center">Ranks</div>
                            <input
                              type="number"
                              min="0"
                              value={skillRank}
                              onChange={(e) => handleSkillRankChange(skill.id, parseInt(e.target.value) || 0)}
                              className="w-full bg-[#262626] border-2 border-[#2F2F2F] rounded-lg px-2 py-1 text-white text-center text-sm font-semibold focus:outline-none focus:border-[#38bdf8] transition-colors"
                            />
                          </div>
                          <div className={`rounded-lg p-2 text-center ${
                            advantageBonus > 0 
                              ? 'bg-[#9E7FFF]/10 border border-[#9E7FFF]/30' 
                              : 'bg-[#171717]'
                          }`}>
                            <div className="text-xs text-[#A3A3A3] mb-1">Advantages</div>
                            <div className={`text-sm font-semibold ${
                              advantageBonus > 0 ? 'text-[#9E7FFF]' : 'text-white'
                            }`}>
                              +{advantageBonus}
                            </div>
                          </div>
                          <div className="bg-[#171717] rounded-lg p-2 text-center">
                            <div className="text-xs text-[#A3A3A3] mb-1">Cost</div>
                            <div className="text-sm font-semibold text-[#38bdf8]">
                              {cost.toFixed(1)} PP
                            </div>
                          </div>
                        </div>

                        {/* PL Cap Warning */}
                        {isCapped && (
                          <div className="flex items-start gap-2 p-3 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-lg">
                            <AlertTriangle className="w-4 h-4 text-[#ef4444] flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-[#ef4444] font-semibold">
                              Total bonus (+{totalBonus}) exceeds PL+10 cap ({powerLevel + 10})
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
