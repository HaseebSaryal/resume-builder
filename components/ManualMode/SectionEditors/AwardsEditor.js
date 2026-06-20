'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

export default function AwardsEditor() {
  const { awards, addAward, updateAward, removeAward } = useResumeStore();

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Awards & Achievements</h2>
        <button onClick={addAward} className="flex items-center gap-1 text-sm text-[#6965db]">
          <Plus className="w-4 h-4" /> Add Award
        </button>
      </div>
      {awards.map((award) => (
        <div key={award.id} className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl space-y-2">
          <div className="flex justify-end">
            <button onClick={() => removeAward(award.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
          </div>
          <input className={inputClass} placeholder="Award Name" value={award.name} onChange={(e) => updateAward(award.id, { name: e.target.value })} />
          <input className={inputClass} placeholder="Issuing Organization" value={award.issuer} onChange={(e) => updateAward(award.id, { issuer: e.target.value })} />
          <input className={inputClass} placeholder="Date" value={award.date} onChange={(e) => updateAward(award.id, { date: e.target.value })} />
          <textarea className={`${inputClass} h-16`} placeholder="Description" value={award.description} onChange={(e) => updateAward(award.id, { description: e.target.value })} />
        </div>
      ))}
    </div>
  );
}
