'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const DEGREE_TYPES = ['BS', 'MS', 'PhD', 'Diploma', 'Certificate', 'Other'];

export default function Step3Education() {
  const { education, addEducation, updateEducation, removeEducation } = useResumeStore();

  return (
    <div className="space-y-4 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Education</h2>
        {education.length < 5 && (
          <button onClick={addEducation} className="flex items-center gap-1 text-sm text-[#6965db] hover:underline">
            <Plus className="w-4 h-4" /> Add Education
          </button>
        )}
      </div>
      {education.map((edu) => (
        <div key={edu.id} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-3">
          <div className="flex justify-end">
            <button onClick={() => removeEducation(edu.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="text-xs text-zinc-500">Institution *</label>
              <input className={inputClass} value={edu.institution} onChange={(e) => updateEducation(edu.id, { institution: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Degree Type</label>
              <select className={inputClass} value={edu.degreeType} onChange={(e) => updateEducation(edu.id, { degreeType: e.target.value })}>
                {DEGREE_TYPES.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-zinc-500">Field of Study *</label>
              <input className={inputClass} value={edu.field} onChange={(e) => updateEducation(edu.id, { field: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Start Year</label>
              <input className={inputClass} value={edu.startYear} onChange={(e) => updateEducation(edu.id, { startYear: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-zinc-500">End Year</label>
              <input className={inputClass} value={edu.endYear} onChange={(e) => updateEducation(edu.id, { endYear: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Grade/GPA</label>
              <input className={inputClass} value={edu.grade} onChange={(e) => updateEducation(edu.id, { grade: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Relevant Courses</label>
              <input className={inputClass} placeholder="Comma separated" value={edu.courses} onChange={(e) => updateEducation(edu.id, { courses: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-zinc-500">Achievements</label>
              <textarea className={`${inputClass} h-16`} value={edu.achievements} onChange={(e) => updateEducation(edu.id, { achievements: e.target.value })} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
