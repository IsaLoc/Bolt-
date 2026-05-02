import React, { useState, useMemo } from 'react';
import { Search, Plus, X, TrendingUp, Award, AlertTriangle } from 'lucide-react';
import { Advantage, SelectedAdvantage } from '../types/character';
import { ADVANTAGES } from '../data/advantages';

interface AdvantageSelectorProps {
  selectedAdvantages: SelectedAdvantage[];
  onAdvantagesChange: (advantages: SelectedAdvantage[]) => void;
  powerLevel: number;
}

export default function AdvantageSelector({ 
  selectedAdvantages, 
  onAdvantagesChange,
  powerLevel 
}: AdvantageSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredAdvantages = useMemo(() => {
    return ADVANTAGES.filter(adv => 
      adv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      adv.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalPowerPoints = useMemo(() => {
    return selectedAdvantages.reduce((sum, sel) => sum + sel.ranks, 0);
  }, [selectedAdvantages]);

  const getAdvantageById = (id: string): Advantage | undefined => {
    return ADVANTAGES.find(adv => adv.id === id);
  };

  const handleAddAdvantage = (advantage: Advantage) => {
    const existing = selectedAdvantages.find(sel => sel.advantageId === advantage.id);
    
    if (existing) {
      // If ranked, increase ranks
      if (advantage.type === 'ranked') {
        const maxRanks = advantage.maxRanks || 20;
        if (existing.ranks < maxRanks) {
          onAdvantagesChange(
            selectedAdvantages.map(sel =>
              sel.advantageId === advantage.id
                ? { ...sel, ranks: sel.ranks + 1 }
                : sel
            )
          );
        }
      }
    } else {
      // Add new advantage
      onAdvantagesChange([
        ...selectedAdvantages,
        { advantageId: advantage.id, ranks: 1 }
      ]);
    }
    
    setSearchTerm('');
    setIsDropdownOpen(false);
  };

  const handleRemoveAdvantage = (advantageId: string) => {
    onAdvantagesChange(selectedAdvantages.filter(sel => sel.advantageId !== advantageId));
  };

  const handleRankChange = (advantageId: string, newRanks: number) => {
    const advantage = getAdvantageById(advantageId);
    if (!advantage) return;

    const maxRanks = advantage.maxRanks || 20;
    const clampedRanks = Math.max(1, Math.min(newRanks, maxRanks));

    onAdvantagesChange(
      selectedAdvantages.map(sel =>
        sel.advantageId === advantageId
          ? { ...sel, ranks: clampedRanks }
          : sel
      )
    );
  };

  const getDefenseBonusWarning = (advantage: Advantage, ranks: number): string | null => {
    if (!advantage.defenseBonus) return null;

    const totalBonus = advantage.defenseBonus.perRank * ranks;
    const defenseName = advantage.defenseBonus.defense;
    const limit = powerLevel * 2;

    // This is a simplified check - in real implementation, you'd check against actual defense pairs
    if (totalBonus > limit) {
      return `Warning: ${totalBonus} bonus to ${defenseName} may exceed PL ${powerLevel} cap (${limit})`;
    }

    return null;
  };

  return (
    <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#f472b6]/10 to-[#9E7FFF]/10 border-b border-[#2F2F2F] p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Award className="w-6 h-6 text-[#f472b6]" />
            Advantages
          </h2>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm text-[#A3A3A3]">Total Cost</div>
              <div className="text-2xl font-bold text-[#f472b6]">{totalPowerPoints} PP</div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A3A3A3]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              placeholder="Search advantages..."
              className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-[#A3A3A3]/50 focus:outline-none focus:border-[#f472b6] transition-colors"
            />
          </div>

          {/* Dropdown */}
          {isDropdownOpen && searchTerm && (
            <div className="absolute z-50 w-full mt-2 bg-[#171717] border-2 border-[#2F2F2F] rounded-xl shadow-2xl max-h-96 overflow-y-auto">
              {filteredAdvantages.length > 0 ? (
                <div className="p-2">
                  {filteredAdvantages.map((advantage) => {
                    const isSelected = selectedAdvantages.some(
                      sel => sel.advantageId === advantage.id
                    );
                    const selectedAdv = selectedAdvantages.find(
                      sel => sel.advantageId === advantage.id
                    );

                    return (
                      <button
                        key={advantage.id}
                        onClick={() => handleAddAdvantage(advantage)}
                        className="w-full text-left p-4 rounded-lg hover:bg-[#262626] transition-colors group"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-white group-hover:text-[#f472b6] transition-colors">
                                {advantage.name}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-lg font-semibold ${
                                advantage.type === 'ranked'
                                  ? 'bg-[#38bdf8]/10 text-[#38bdf8]'
                                  : 'bg-[#10b981]/10 text-[#10b981]'
                              }`}>
                                {advantage.type === 'ranked' ? 'Ranked' : 'Flat'}
                              </span>
                              {advantage.defenseBonus && (
                                <span className="text-xs px-2 py-1 rounded-lg font-semibold bg-[#9E7FFF]/10 text-[#9E7FFF]">
                                  +{advantage.defenseBonus.perRank} {advantage.defenseBonus.defense}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#A3A3A3] line-clamp-2">
                              {advantage.description}
                            </p>
                            {isSelected && selectedAdv && (
                              <div className="mt-2 text-xs text-[#f472b6] font-semibold">
                                Currently selected: {selectedAdv.ranks} rank{selectedAdv.ranks > 1 ? 's' : ''}
                              </div>
                            )}
                          </div>
                          <Plus className="w-5 h-5 text-[#A3A3A3] group-hover:text-[#f472b6] transition-colors flex-shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-[#A3A3A3]">
                  No advantages found matching "{searchTerm}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Selected Advantages */}
      <div className="p-8">
        {selectedAdvantages.length > 0 ? (
          <div className="space-y-4">
            {selectedAdvantages.map((selected) => {
              const advantage = getAdvantageById(selected.advantageId);
              if (!advantage) return null;

              const warning = getDefenseBonusWarning(advantage, selected.ranks);

              return (
                <div
                  key={selected.advantageId}
                  className="bg-[#171717] border-2 border-[#2F2F2F] rounded-xl p-4 hover:border-[#f472b6]/30 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-white">{advantage.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-lg font-semibold ${
                          advantage.type === 'ranked'
                            ? 'bg-[#38bdf8]/10 text-[#38bdf8]'
                            : 'bg-[#10b981]/10 text-[#10b981]'
                        }`}>
                          {advantage.type === 'ranked' ? 'Ranked' : 'Flat'}
                        </span>
                        {advantage.defenseBonus && (
                          <span className="text-xs px-2 py-1 rounded-lg font-semibold bg-[#9E7FFF]/10 text-[#9E7FFF] flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            +{advantage.defenseBonus.perRank * selected.ranks} {advantage.defenseBonus.defense}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#A3A3A3] mb-3">{advantage.description}</p>

                      {/* Rank Selector for Ranked Advantages */}
                      {advantage.type === 'ranked' && (
                        <div className="flex items-center gap-3">
                          <label className="text-sm font-semibold text-[#A3A3A3]">Ranks:</label>
                          <input
                            type="number"
                            min="1"
                            max={advantage.maxRanks || 20}
                            value={selected.ranks}
                            onChange={(e) => handleRankChange(selected.advantageId, parseInt(e.target.value) || 1)}
                            className="w-20 bg-[#262626] border-2 border-[#2F2F2F] rounded-lg px-3 py-2 text-white text-center font-semibold focus:outline-none focus:border-[#f472b6] transition-colors"
                          />
                          <span className="text-sm text-[#A3A3A3]">
                            / {advantage.maxRanks || 20} max
                          </span>
                          <span className="text-sm font-semibold text-[#f472b6] ml-auto">
                            {selected.ranks} PP
                          </span>
                        </div>
                      )}

                      {advantage.type === 'flat' && (
                        <div className="text-sm font-semibold text-[#f472b6]">
                          Cost: 1 PP
                        </div>
                      )}

                      {/* Warning for Defense Bonuses */}
                      {warning && (
                        <div className="mt-3 flex items-start gap-2 p-3 bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg">
                          <AlertTriangle className="w-4 h-4 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-[#f59e0b] font-semibold">{warning}</p>
                        </div>
                      )}
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveAdvantage(selected.advantageId)}
                      className="p-2 hover:bg-[#ef4444]/10 rounded-lg transition-colors group"
                      title="Remove advantage"
                    >
                      <X className="w-5 h-5 text-[#A3A3A3] group-hover:text-[#ef4444] transition-colors" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Award className="w-16 h-16 text-[#A3A3A3]/30 mx-auto mb-4" />
            <p className="text-[#A3A3A3] mb-2">No advantages selected</p>
            <p className="text-sm text-[#A3A3A3]/70">
              Search and add advantages to enhance your character
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
