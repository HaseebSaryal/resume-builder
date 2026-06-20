'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

export default function VolunteerEditor() {
  const { volunteer, addVolunteer, updateVolunteer, removeVolunteer } = useResumeStore();

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Volunteer Work</h2>
        <button onClick={addVolunteer} className="flex items-center gap-1 text-sm text-[#6965db]">
          <Plus className="w-4 h-4" /> Add Volunteer
        </button>
      </div>
      {volunteer.map((v) => (
        <div key={v.id} className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl space-y-2">
          <div className="flex justify-end">
            <button onClick={() => removeVolunteer(v.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
          </div>
          <input className={inputClass} placeholder="Organization" value={v.organization} onChange={(e) => updateVolunteer(v.id, { organization: e.target.value })} />
          <input className={inputClass} placeholder="Role" value={v.role} onChange={(e) => updateVolunteer(v.id, { role: e.target.value })} />
          <input className={inputClass} placeholder="Duration" value={v.duration} onChange={(e) => updateVolunteer(v.id, { duration: e.target.value })} />
          <textarea className={`${inputClass} h-20`} placeholder="Description" value={v.description} onChange={(e) => updateVolunteer(v.id, { description: e.target.value })} />
        </div>
      ))}
    </div>
  );
}
