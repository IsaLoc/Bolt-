import { useState, useMemo } from 'react';
import { Search, Filter, X, Sparkles, Zap, Shield, Wind, Target } from 'lucide-react';
import { PowerTemplate } from '../types/power';
import { POWER_TEMPLATES, searchTemplates } from '../data/powerTemplates';
import { getEffectById } from '../data/powerEffects';
import { calculatePowerCost } from '../utils/powerUtils';

interface PowerGalleryProps {
  onSelectTemplate: (template: PowerTemplate, customRanks?: number) => void;
  onClose: () => void;
  powerLevel: number;
}

export default function PowerGallery({ onSelectTemplate, onClose, powerLevel }: PowerGalleryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<PowerTemplate | null>(null);
  const [customRanks, setCustomRanks] = useState<number>(10);

  const categories = [
    { id: 'all', name: 'All Powers', icon: Sparkles },
    { id: 'offensive', name: 'Offensive', icon: Zap },
    { id: 'defensive', name: 'Defensive', icon: Shield },
    { id: 'movement', name: 'Movement', icon: Wind },
    { id: 'control', name: 'Control', icon: Target },
  ];

  const filteredTemplates = useMemo(() => {
    let templates = searchTerm ? searchTemplates(searchTerm) : POWER_TEMPLATES;
    
    if (selectedCategory !== 'all') {
      templates = templates.filter(t => t.category === selectedCategory);
    }
    
    return templates;
  }, [searchTerm, selectedCategory]);

  const handleTemplateClick = (template: PowerTemplate) => {
    setSelectedTemplate(template);
    setCustomRanks(template.suggestedRanks);
  };

  const handleApplyTemplate = () => {
    if (selectedTemplate) {
      onSelectTemplate(selectedTemplate, customRanks);
      onClose();
    }
  };

  const getTemplateCost = (template: PowerTemplate, ranks: number) => {
    const effect = getEffectById(template.baseEffect);
    if (!effect) return 0;

    // Calculate cost with modifiers
    let costPerRank = effect.baseCost;
    
    template.appliedModifiers.forEach(modId => {
      // Simplified cost calculation for preview
      if (modId === 'ranged' || modId === 'area' || modId === 'multiattack' || modId === 'sustained') {
        costPerRank += 1;
      } else if (modId === 'limited-close' || modId === 'limited-half' || modId === 'unreliable' || modId === 'fades') {
        costPerRank -= 1;
      }
    });

    // Apply minimum cost floor
    costPerRank = Math.max(costPerRank, 0.2);

    return costPerRank * ranks;
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#262626] rounded-3xl shadow-2xl border-2 border-[#2F2F2F] max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#9E7FFF]/20 to-[#f472b6]/20 border-b border-[#2F2F2F] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-[#9E7FFF]" />
              <div>
                <h2 className="text-3xl font-bold text-white">Power Gallery</h2>
                <p className="text-sm text-[#A3A3A3] mt-1">
                  Browse and select pre-built power templates
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#171717] rounded-xl transition-colors"
            >
              <X className="w-6 h-6 text-[#A3A3A3]" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A3A3A3]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search powers by name, description, or tags..."
              className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-[#A3A3A3]/50 focus:outline-none focus:border-[#9E7FFF] transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-[#9E7FFF] to-[#f472b6] text-white'
                      : 'bg-[#171717] text-[#A3A3A3] hover:bg-[#2F2F2F]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Template Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemplates.map((template) => {
                const effect = getEffectById(template.baseEffect);
                const estimatedCost = getTemplateCost(template, template.suggestedRanks);
                const isSelected = selectedTemplate?.id === template.id;

                return (
                  <button
                    key={template.id}
                    onClick={() => handleTemplateClick(template)}
                    className={`text-left p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? 'bg-[#9E7FFF]/10 border-[#9E7FFF] shadow-lg shadow-[#9E7FFF]/20'
                        : 'bg-[#171717] border-[#2F2F2F] hover:border-[#9E7FFF]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-4xl">{template.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white mb-1">{template.name}</h3>
                        <p className="text-xs text-[#A3A3A3] line-clamp-2">
                          {template.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#A3A3A3]">Base Effect:</span>
                        <span className="text-white font-semibold">{effect?.name}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#A3A3A3]">Suggested Ranks:</span>
                        <span className="text-[#38bdf8] font-semibold">
                          {template.suggestedRanks}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#A3A3A3]">Est. Cost:</span>
                        <span className="text-[#10b981] font-semibold">
                          ~{estimatedCost.toFixed(1)} PP
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {template.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 bg-[#262626] text-[#A3A3A3] rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Modifiers Count */}
                    {template.appliedModifiers.length > 0 && (
                      <div className="mt-3 text-xs text-[#9E7FFF] font-semibold">
                        {template.appliedModifiers.length} modifier
                        {template.appliedModifiers.length !== 1 ? 's' : ''} applied
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <Sparkles className="w-16 h-16 text-[#A3A3A3]/30 mx-auto mb-4" />
                <p className="text-[#A3A3A3] text-lg">No powers found</p>
                <p className="text-sm text-[#A3A3A3]/70 mt-2">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>

          {/* Detail Panel */}
          {selectedTemplate && (
            <div className="w-96 border-l border-[#2F2F2F] bg-[#171717] p-6 overflow-y-auto">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{selectedTemplate.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {selectedTemplate.name}
                </h3>
                <p className="text-sm text-[#A3A3A3]">{selectedTemplate.description}</p>
              </div>

              {/* Details */}
              <div className="space-y-4 mb-6">
                <div className="bg-[#262626] rounded-xl p-4">
                  <p className="text-xs text-[#A3A3A3] mb-2">Base Effect</p>
                  <p className="text-white font-semibold">
                    {getEffectById(selectedTemplate.baseEffect)?.name}
                  </p>
                </div>

                <div className="bg-[#262626] rounded-xl p-4">
                  <p className="text-xs text-[#A3A3A3] mb-2">Applied Modifiers</p>
                  {selectedTemplate.appliedModifiers.length > 0 ? (
                    <div className="space-y-1">
                      {selectedTemplate.appliedModifiers.map((modId) => (
                        <div
                          key={modId}
                          className="text-sm text-white bg-[#171717] px-2 py-1 rounded"
                        >
                          {modId.split('-').map(word => 
                            word.charAt(0).toUpperCase() + word.slice(1)
                          ).join(' ')}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#A3A3A3]">No modifiers</p>
                  )}
                </div>

                <div className="bg-[#262626] rounded-xl p-4">
                  <p className="text-xs text-[#A3A3A3] mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-[#9E7FFF]/10 text-[#9E7FFF] rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rank Customization */}
              <div className="bg-[#262626] rounded-xl p-4 mb-6">
                <label className="block text-sm font-semibold text-[#A3A3A3] mb-3">
                  Customize Ranks
                </label>
                <input
                  type="number"
                  min="1"
                  max={powerLevel * 2}
                  value={customRanks}
                  onChange={(e) => setCustomRanks(Number(e.target.value))}
                  className="w-full bg-[#171717] border-2 border-[#2F2F2F] rounded-xl px-4 py-3 text-white text-center text-2xl font-bold focus:outline-none focus:border-[#9E7FFF] transition-colors"
                />
                <p className="text-xs text-[#A3A3A3] text-center mt-2">
                  Suggested: {selectedTemplate.suggestedRanks} ranks
                </p>
                <p className="text-xs text-[#A3A3A3] text-center mt-1">
                  Max for PL {powerLevel}: {powerLevel * 2} ranks
                </p>
              </div>

              {/* Cost Preview */}
              <div className="bg-gradient-to-r from-[#10b981]/10 to-[#38bdf8]/10 border border-[#10b981]/30 rounded-xl p-4 mb-6">
                <p className="text-sm text-[#A3A3A3] mb-2">Estimated Cost</p>
                <p className="text-3xl font-bold text-[#10b981]">
                  {getTemplateCost(selectedTemplate, customRanks).toFixed(1)} PP
                </p>
                <p className="text-xs text-[#A3A3A3] mt-2">
                  This is an estimate. Final cost may vary based on modifiers.
                </p>
              </div>

              {/* Apply Button */}
              <button
                onClick={handleApplyTemplate}
                className="w-full bg-gradient-to-r from-[#9E7FFF] to-[#f472b6] text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-[#9E7FFF]/50 transition-all"
              >
                Apply Template
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
