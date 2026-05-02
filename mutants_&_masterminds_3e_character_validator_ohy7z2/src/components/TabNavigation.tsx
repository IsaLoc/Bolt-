import { User, Brain, Zap, Shield, Dices } from 'lucide-react';

interface TabNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function TabNavigation({ activeTab, setActiveTab }: TabNavigationProps) {
  const tabs = [ 
    { id: 'identity', label: 'Identity', icon: <User className="w-5 h-5" /> },
    { id: 'abilities', label: 'Stats', icon: <Brain className="w-5 h-5" /> },
    { id: 'powers', label: 'Powers', icon: <Zap className="w-5 h-5" /> },
    { id: 'defenses', label: 'Defenses', icon: <Shield className="w-5 h-5" /> },
    { id: 'gameplay', label: 'Virtual DM', icon: <Dices className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6 bg-[#171717] p-2 rounded-2xl border border-[#2F2F2F]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all duration-300 flex-1 min-w-[140px] ${
              isActive
                ? 'bg-gradient-to-r from-[#9E7FFF] to-[#f472b6] text-white shadow-lg shadow-[#9E7FFF]/20'
                : 'text-[#A3A3A3] hover:text-white hover:bg-[#262626]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
} 