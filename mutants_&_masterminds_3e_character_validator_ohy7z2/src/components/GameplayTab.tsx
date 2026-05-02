import { useState } from 'react';
import { Dices, Swords, Shield as ShieldIcon, Zap } from 'lucide-react';
import { Power } from '../types/power';
import { getAttackBonusForPower } from '../utils/powerUtils';

interface GameplayTabProps {
  characterName: string; abilityRanks: Record<string, number>;
  skillRanks: any[]; powers: Power[]; finalDefenses: Record<string, number>;
  initiativeBonus: number;
}

export default function GameplayTab({ characterName, abilityRanks, skillRanks, powers, finalDefenses, initiativeBonus }: GameplayTabProps) {
  const [gameLog, setGameLog] = useState<string[]>([]);
  const rollD20 = (modifier: number, reason: string) => {
    const roll = Math.floor(Math.random() * 20) + 1;
    setGameLog(prev => [`> ${characterName || 'Hero'} rolls ${reason}: 1d20 (${roll}) + ${modifier} = [ ${roll + modifier} ]`, ...prev]);
  };
  const closeCombatBonus = (abilityRanks.fighting || 0) + (skillRanks.find(s => s.skillId === 'close-combat')?.ranks || 0);
  const rangedCombatBonus = (abilityRanks.dexterity || 0) + (skillRanks.find(s => s.skillId === 'ranged-combat')?.ranks || 0);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><Zap className="text-[#f59e0b]" /> Combat Status</h3>
            <button onClick={() => rollD20(initiativeBonus, "Initiative")} className="bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/50 px-4 py-2 rounded-xl font-bold">Roll Initiative (+{initiativeBonus})</button>
          </div>
        </div>
        <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Swords className="text-[#ef4444]" /> Quick Attacks</h3>
          <div className="space-y-3">
            {powers.map(power => {
              const atkBonus = getAttackBonusForPower(power, closeCombatBonus, rangedCombatBonus);
              return (
                <button key={power.id} onClick={() => rollD20(atkBonus, `${power.name} Attack`)} className="w-full flex justify-between p-3 bg-[#171717] hover:bg-[#ef4444]/10 border border-[#2F2F2F] rounded-xl group">
                  <span className="text-white font-semibold">{power.name}</span>
                  <span className="bg-[#ef4444] text-white px-3 py-1 rounded-lg font-bold">+{atkBonus}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><ShieldIcon className="text-[#10b981]" /> Defenses</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(finalDefenses).map(([def, val]) => (
              <button key={def} onClick={() => rollD20(val, `${def} Save`)} className="flex justify-between p-3 bg-[#171717] hover:bg-[#10b981]/10 border border-[#2F2F2F] rounded-xl">
                <span className="text-[#A3A3A3] capitalize">{def}</span><span className="text-white font-bold">+{val}</span>
              </button>
            ))}
          </div>
          {powers.some(p => p.effectId === 'immunity') && (
            <div className="mt-4 pt-4 border-t border-[#2F2F2F]">
              <span className="text-xs text-[#A3A3A3] uppercase tracking-wider font-bold mb-2 block">Active Immunities</span>
              <div className="flex flex-wrap gap-2">
                {powers.filter(p => p.effectId === 'immunity').map(power => (
                  <span key={power.id} className="bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30 px-2 py-1 rounded text-xs font-semibold">{power.name}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="bg-[#0B0B0D] rounded-3xl p-6 border border-[#2F2F2F] flex flex-col h-[600px]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2"><Dices className="text-[#9E7FFF]" /> Virtual Game Log</h3>
          <button onClick={() => rollD20(0, "a flat d20")} className="bg-[#9E7FFF]/20 text-[#9E7FFF] px-4 py-2 rounded-xl font-semibold">Roll 1d20</button>
        </div>
        <div className="flex-1 bg-[#111111] border border-[#2F2F2F] rounded-xl p-4 overflow-y-auto font-mono text-sm space-y-2 flex flex-col-reverse">
          {gameLog.map((log, i) => <div key={i} className="text-[#38bdf8] border-b border-[#2F2F2F] pb-2">{log}</div>)}
        </div>
      </div>
    </div>
  );
} 