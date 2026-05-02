import { useState, useEffect } from 'react';
import { BookOpen, Target, Heart, AlertTriangle, Plus, Trash2 } from 'lucide-react';

interface Complication {
  id: string; name: string; description: string;
}

export default function IdentityTab() {
  const [backstory, setBackstory] = useState(() => localStorage.getItem('mm3e_backstory') || '');
  const [motivation, setMotivation] = useState(() => localStorage.getItem('mm3e_motivation') || '');
  const [attachments, setAttachments] = useState(() => localStorage.getItem('mm3e_attachments') || '');
  const [complications, setComplications] = useState<Complication[]>(() => {
    const saved = localStorage.getItem('mm3e_complications');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => { localStorage.setItem('mm3e_backstory', backstory); }, [backstory]);
  useEffect(() => { localStorage.setItem('mm3e_motivation', motivation); }, [motivation]);
  useEffect(() => { localStorage.setItem('mm3e_attachments', attachments); }, [attachments]);
  useEffect(() => { localStorage.setItem('mm3e_complications', JSON.stringify(complications)); }, [complications]);

  const addComplication = () => setComplications([...complications, { id: Date.now().toString(), name: '', description: '' }]);
  const removeComplication = (id: string) => setComplications(complications.filter(c => c.id !== id));
  const updateComplication = (id: string, field: keyof Complication, value: string) => {
    setComplications(complications.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><BookOpen className="text-[#9E7FFF]" /> Backstory</h3>
        <textarea value={backstory} onChange={(e) => setBackstory(e.target.value)} className="w-full h-40 bg-[#171717] border border-[#2F2F2F] rounded-xl p-4 text-white resize-none focus:outline-none focus:border-[#9E7FFF]" placeholder="Where did your hero come from?" />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Target className="text-[#38bdf8]" /> Motivation</h3>
          <textarea value={motivation} onChange={(e) => setMotivation(e.target.value)} className="w-full h-32 bg-[#171717] border border-[#2F2F2F] rounded-xl p-4 text-white resize-none focus:outline-none focus:border-[#38bdf8]" placeholder="Why do they fight?" />
        </div>
        <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Heart className="text-[#f472b6]" /> Attachments</h3>
          <textarea value={attachments} onChange={(e) => setAttachments(e.target.value)} className="w-full h-32 bg-[#171717] border border-[#2F2F2F] rounded-xl p-4 text-white resize-none focus:outline-none focus:border-[#f472b6]" placeholder="Who do they protect?" />
        </div>
      </div>
      <div className="bg-[#262626] rounded-3xl p-6 border border-[#2F2F2F]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2"><AlertTriangle className="text-[#f59e0b]" /> Complications</h3>
          <button onClick={addComplication} className="flex items-center gap-1 bg-[#f59e0b]/20 text-[#f59e0b] px-3 py-1.5 rounded-lg font-semibold text-sm"><Plus className="w-4 h-4" /> Add</button>
        </div>
        <div className="space-y-4">
          {complications.map((comp) => (
            <div key={comp.id} className="bg-[#171717] border border-[#2F2F2F] rounded-xl p-4 flex gap-4">
              <div className="flex-1 space-y-3">
                <input type="text" value={comp.name} onChange={(e) => updateComplication(comp.id, 'name', e.target.value)} className="w-full bg-transparent border-b border-[#2F2F2F] text-white font-bold focus:outline-none focus:border-[#f59e0b] pb-1" placeholder="Complication Name" />
                <textarea value={comp.description} onChange={(e) => updateComplication(comp.id, 'description', e.target.value)} className="w-full bg-[#262626] border border-[#2F2F2F] rounded-lg p-2 text-sm text-[#A3A3A3] resize-none focus:outline-none focus:border-[#f59e0b]" placeholder="Describe..." rows={2} />
              </div>
              <button onClick={() => removeComplication(comp.id)} className="text-[#A3A3A3] hover:text-[#ef4444] p-2 h-fit rounded-lg hover:bg-[#ef4444]/10 transition-colors"><Trash2 className="w-5 h-5" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 