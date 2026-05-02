import { useMemo } from 'react';
import { TrendingUp, Zap, Shield, Star, BookOpen, Sparkles } from 'lucide-react';

interface PowerPointTrackerProps {
  powerLevel: number;
  abilityRanks: Record<string, number>;
  additionalDefenseRanks: {
    dodge: number;
    parry: number;
    fortitude: number;
    toughness: number;
    will: number;
  };
  advantagesTotalCost: number;
  skillsTotalCost: number;
  powersTotalCost: number;
}

export default function PowerPointTracker({
  powerLevel,
  abilityRanks,
  additionalDefenseRanks,
  advantagesTotalCost,
  skillsTotalCost,
  powersTotalCost,
}: PowerPointTrackerProps) {
  // Calculate total ability cost (2 PP per rank)
  const abilitiesTotalCost = useMemo(() => {
    return Object.values(abilityRanks).reduce((sum, rank) => sum + (rank * 2), 0);
  }, [abilityRanks]);

  // Calculate total defense cost (1 PP per rank for additional ranks only)
  const defensesTotalCost = useMemo(() => {
    return Object.values(additionalDefenseRanks).reduce((sum, rank) => sum + rank, 0);
  }, [additionalDefenseRanks]);

  // Calculate total spent
  const totalSpent = useMemo(() => {
    return abilitiesTotalCost + defensesTotalCost + advantagesTotalCost + skillsTotalCost + powersTotalCost;
  }, [abilitiesTotalCost, defensesTotalCost, advantagesTotalCost, skillsTotalCost, powersTotalCost]);

  // Calculate total allowed (15 PP per PL)
  const totalAllowed = powerLevel * 15;

  // Calculate remaining
  const remaining = totalAllowed - totalSpent;

  // Determine status color
  const getStatusColor = () => {
    if (remaining < 0) return 'text-[#ef4444]'; // Over budget - RED
    if (remaining === 0) return 'text-[#10b981]'; // Perfect - GREEN
    if (remaining <= 5) return 'text-[#f59e0b]'; // Close - ORANGE
    return 'text-[#38bdf8]'; // Plenty left - BLUE
  };

  return (
    <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#9E7FFF]/20 to-[#f472b6]/20 border-b border-[#2F2F2F] p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-[#9E7FFF]" />
            <h2 className="text-2xl font-bold text-white">Power Point Budget</h2>
          </div>
          <div className="text-right">
            <p className="text-sm text-[#A3A3A3] mb-1">Total Budget</p>
            <p className="text-3xl font-bold text-white">{totalAllowed} PP</p>
          </div>
        </div>
      </div>

      {/* Budget Breakdown - 6 COLUMNS */}
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {/* Abilities */}
          <div className="bg-[#171717] rounded-xl p-4 border-2 border-[#2F2F2F]">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-[#9E7FFF]" />
              <p className="text-xs font-semibold text-[#A3A3A3]">Abilities</p>
            </div>
            <p className="text-2xl font-bold text-white">{abilitiesTotalCost}</p>
            <p className="text-xs text-[#A3A3A3] mt-1">2 PP/rank</p>
          </div>

          {/* Defenses */}
          <div className="bg-[#171717] rounded-xl p-4 border-2 border-[#2F2F2F]">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-[#38bdf8]" />
              <p className="text-xs font-semibold text-[#A3A3A3]">Defenses</p>
            </div>
            <p className="text-2xl font-bold text-white">{defensesTotalCost}</p>
            <p className="text-xs text-[#A3A3A3] mt-1">1 PP/rank</p>
          </div>

          {/* Advantages */}
          <div className="bg-[#171717] rounded-xl p-4 border-2 border-[#2F2F2F]">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-[#f472b6]" />
              <p className="text-xs font-semibold text-[#A3A3A3]">Advantages</p>
            </div>
            <p className="text-2xl font-bold text-white">{advantagesTotalCost}</p>
            <p className="text-xs text-[#A3A3A3] mt-1">1 PP/rank</p>
          </div>

          {/* Skills */}
          <div className="bg-[#171717] rounded-xl p-4 border-2 border-[#2F2F2F]">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-[#10b981]" />
              <p className="text-xs font-semibold text-[#A3A3A3]">Skills</p>
            </div>
            <p className="text-2xl font-bold text-white">{skillsTotalCost.toFixed(1)}</p>
            <p className="text-xs text-[#A3A3A3] mt-1">0.5 PP/rank</p>
          </div>

          {/* Powers - NEW */}
          <div className="bg-[#171717] rounded-xl p-4 border-2 border-[#2F2F2F]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#f59e0b]" />
              <p className="text-xs font-semibold text-[#A3A3A3]">Powers</p>
            </div>
            <p className="text-2xl font-bold text-white">{powersTotalCost.toFixed(1)}</p>
            <p className="text-xs text-[#A3A3A3] mt-1">Variable</p>
          </div>

          {/* Total Spent */}
          <div className="bg-gradient-to-br from-[#9E7FFF]/10 to-[#f472b6]/10 rounded-xl p-4 border-2 border-[#9E7FFF]/30">
            <p className="text-xs font-semibold text-[#A3A3A3] mb-2">Total Spent</p>
            <p className="text-2xl font-bold text-white">{totalSpent.toFixed(1)}</p>
            <p className="text-xs text-[#A3A3A3] mt-1">of {totalAllowed} PP</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-[#A3A3A3]">Budget Usage</p>
            <p className={`text-sm font-bold ${getStatusColor()}`}>
              {remaining >= 0 ? `${remaining.toFixed(1)} PP Remaining` : `${Math.abs(remaining).toFixed(1)} PP Over Budget`}
            </p>
          </div>
          <div className="h-3 bg-[#171717] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                remaining < 0
                  ? 'bg-gradient-to-r from-[#ef4444] to-[#f59e0b]'
                  : remaining === 0
                  ? 'bg-gradient-to-r from-[#10b981] to-[#38bdf8]'
                  : 'bg-gradient-to-r from-[#9E7FFF] to-[#f472b6]'
              }`}
              style={{ width: `${Math.min((totalSpent / totalAllowed) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Status Message */}
        <div className={`text-center p-4 rounded-xl ${
          remaining < 0
            ? 'bg-[#ef4444]/10 border border-[#ef4444]/30'
            : remaining === 0
            ? 'bg-[#10b981]/10 border border-[#10b981]/30'
            : remaining <= 5
            ? 'bg-[#f59e0b]/10 border border-[#f59e0b]/30'
            : 'bg-[#38bdf8]/10 border border-[#38bdf8]/30'
        }`}>
          <p className={`font-semibold ${getStatusColor()}`}>
            {remaining < 0
              ? '⚠️ Over Budget! Reduce abilities, defenses, advantages, skills, or powers.'
              : remaining === 0
              ? '✅ Perfect! You\'ve used exactly your power point budget.'
              : remaining <= 5
              ? '⚡ Almost there! You have a few points left to spend.'
              : '💡 You have plenty of points remaining to build your character.'}
          </p>
        </div>
      </div>
    </div>
  );
}
