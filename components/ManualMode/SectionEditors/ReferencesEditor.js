'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

export default function ReferencesEditor() {
  const { references, setReferences, addReference, updateReference, removeReference } = useResumeStore();

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">References</h2>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={references.availableOnRequest}
          onChange={(e) => setReferences({ ...references, availableOnRequest: e.target.checked })}
        />
        References available upon request
      </label>
      {!references.availableOnRequest && (
        <>
          <button onClick={addReference} className="flex items-center gap-1 text-sm text-[#6965db]">
            <Plus className="w-4 h-4" /> Add Reference
          </button>
          {references.items.map((ref) => (
            <div key={ref.id} className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl space-y-2">
              <div className="flex justify-end">
                <button onClick={() => removeReference(ref.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
              <input className={inputClass} placeholder="Name" value={ref.name} onChange={(e) => updateReference(ref.id, { name: e.target.value })} />
              <input className={inputClass} placeholder="Title" value={ref.title} onChange={(e) => updateReference(ref.id, { title: e.target.value })} />
              <input className={inputClass} placeholder="Company" value={ref.company} onChange={(e) => updateReference(ref.id, { company: e.target.value })} />
              <input className={inputClass} placeholder="Email" value={ref.email} onChange={(e) => updateReference(ref.id, { email: e.target.value })} />
              <input className={inputClass} placeholder="Phone" value={ref.phone} onChange={(e) => updateReference(ref.id, { phone: e.target.value })} />
            </div>
          ))}
        </>
      )}
    </div>
  );
}
