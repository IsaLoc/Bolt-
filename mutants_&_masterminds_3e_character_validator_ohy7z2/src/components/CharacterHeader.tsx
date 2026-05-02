import { Shield, Zap, User, Ruler, TrendingUp } from 'lucide-react';

interface CharacterHeaderProps {
  characterName: string;
  onCharacterNameChange: (name: string) => void;
  powerLevel: number;
  onPowerLevelChange: (level: number) => void;
  totalPointsSpent: number;
  totalAllowed: number;
  onShowMeasurements: () => void;
}

export default function CharacterHeader({
  characterName,
  onCharacterNameChange,
  powerLevel,
  onPowerLevelChange,
  totalPointsSpent,
  totalAllowed,
  onShowMeasurements,
}: CharacterHeaderProps) {
  // Calculate remaining points
  const remaining = totalAllowed - totalPointsSpent;

  // Determine status color
  const getStatusColor = () => {
    if (remaining < 0) return 'text-[#ef4444]'; // Over budget - RED
    if (remaining === 0) return 'text-[#10b981]'; // Perfect - GREEN
    if (remaining <= 5) return 'text-[#f59e0b]'; // Close - ORANGE
    return 'text-[#38bdf8]'; // Plenty left - BLUE
  };

  const getProgressColor = () => {
    if (remaining < 0) return 'from-[#ef4444] to-[#f59e0b]';
    if (remaining === 0) return 'from-[#10b981] to-[#38bdf8]';
    return 'from-[#9E7FFF] to-[#f472b6]';
  };

  return (
    <div className="space-y-6">
      {/* Title & Measurements Button */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <Shield className="w-12 h-12 text-[#9E7FFF]" />
          <h1 className="text-5xl font-bold bg-gradient-to-r from-[#9E7FFF] to-[#f472b6] bg-clip-text text-transparent">
            M&M 3e Character Builder
          </h1>
        </div>
        <p className="text-[#A3A3A3] text-lg mb-4">
          Build and validate your Mutants & Masterminds 3rd Edition character
        </p>
        <button
          onClick={onShowMeasurements}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#38bdf8] to-[#10b981] rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-[#38bdf8]/50 transition-all"
        >
          <Ruler className="w-4 h-4" />
          Measurements Reference
        </button>
      </div>

      {/* Character Name & Power Level */}
      <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] p-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-[#A3A3A3] mb-3 flex items-center gap-2">
              <User className="w-4 h-4" />
              Character Name
            </label>
            <input
              type="text"
              value={characterName}
              onChange={(e) => onCharacterNameChange(e.target.value)}
              placeholder="Enter character name..."
              className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-xl px-4 py-3 text-white placeholder:text-[#A3A3A3]/50 focus:outline-none focus:border-[#9E7FFF] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#A3A3A3] mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Power Level
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={powerLevel}
              onChange={(e) => onPowerLevelChange(Number(e.target.value))}
              className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#9E7FFF] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Global Power Point Display */}
      <div className="bg-[#262626] rounded-3xl shadow-2xl border border-[#2F2F2F] overflow-hidden">
        <div className="bg-gradient-to-r from-[#9E7FFF]/20 to-[#f472b6]/20 border-b border-[#2F2F2F] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-[#9E7FFF]" />
              <h2 className="text-2xl font-bold text-white">Global Power Point Budget</h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#A3A3A3] mb-1">Total Spent / Budget</p>
              <p className="text-3xl font-bold text-white">
                {totalPointsSpent.toFixed(1)} <span className="text-[#A3A3A3]">/</span> {totalAllowed}
                <span className="text-lg text-[#A3A3A3] ml-2">PP</span>
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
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
                className={`h-full transition-all duration-500 bg-gradient-to-r ${getProgressColor()}`}
                style={{ width: `${Math.min((totalPointsSpent / totalAllowed) * 100, 100)}%` }}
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
    </div>
  );
}
