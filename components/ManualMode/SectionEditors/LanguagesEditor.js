'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../store/resumeStore';
import { PROFICIENCY_LEVELS } from '../../Templates/shared';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const PROFICIENCIES = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];

export default function LanguagesEditor() {
  const { languages, addLanguage, updateLanguage, removeLanguage } = useResumeStore();

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Languages</h2>
        <button onClick={addLanguage} className="flex items-center gap-1 text-sm text-[#6965db]">
          <Plus className="w-4 h-4" /> Add Language
        </button>
      </div>
      {languages.map((lang) => (
        <div key={lang.id} className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl">
          <div className="flex gap-2 mb-2">
            <input className={`${inputClass} flex-1`} placeholder="Language" value={lang.name} onChange={(e) => updateLanguage(lang.id, { name: e.target.value })} />
            <select className={inputClass} value={lang.proficiency} onChange={(e) => updateLanguage(lang.id, { proficiency: e.target.value })}>
              {PROFICIENCIES.map((p) => <option key={p}>{p}</option>)}
            </select>
            <button onClick={() => removeLanguage(lang.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((dot) => (
              <div
                key={dot}
                className={`w-3 h-3 rounded-full ${
                  dot <= (PROFICIENCY_LEVELS[lang.proficiency] || 3)
                    ? 'bg-[#6965db]'
                    : 'bg-zinc-200 dark:bg-zinc-600'
                }`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
