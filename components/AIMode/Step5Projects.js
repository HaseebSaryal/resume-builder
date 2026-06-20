'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const PROJECT_TYPES = ['Personal', 'Academic', 'Open Source', 'Client'];

export default function Step5Projects() {
  const { projects, addProject, updateProject, removeProject } = useResumeStore();

  return (
    <div className="space-y-4 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Projects</h2>
        {projects.length < 6 && (
          <button onClick={addProject} className="flex items-center gap-1 text-sm text-[#6965db] hover:underline">
            <Plus className="w-4 h-4" /> Add Project
          </button>
        )}
      </div>
      {projects.map((proj) => (
        <ProjectCard key={proj.id} proj={proj} onUpdate={updateProject} onRemove={removeProject} />
      ))}
    </div>
  );
}

function ProjectCard({ proj, onUpdate, onRemove }) {
  const [techInput, setTechInput] = useState('');

  const addTech = () => {
    if (techInput.trim()) {
      onUpdate(proj.id, { technologies: [...(proj.technologies || []), techInput.trim()] });
      setTechInput('');
    }
  };

  return (
    <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-3">
      <div className="flex justify-end">
        <button onClick={() => onRemove(proj.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-zinc-500">Project Name *</label>
          <input className={inputClass} value={proj.name} onChange={(e) => onUpdate(proj.id, { name: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-zinc-500">Project Type</label>
          <select className={inputClass} value={proj.type} onChange={(e) => onUpdate(proj.id, { type: e.target.value })}>
            {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-zinc-500">Live URL</label>
          <input className={inputClass} value={proj.liveUrl} onChange={(e) => onUpdate(proj.id, { liveUrl: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-zinc-500">GitHub URL</label>
          <input className={inputClass} value={proj.githubUrl} onChange={(e) => onUpdate(proj.id, { githubUrl: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs text-zinc-500">Technologies (type + Enter)</label>
          <input
            className={inputClass}
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
          />
          <div className="flex flex-wrap gap-1 mt-1">
            {(proj.technologies || []).map((t, i) => (
              <span key={i} className="text-xs px-2 py-0.5 bg-zinc-100 dark:bg-zinc-700 rounded">{t}</span>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs text-zinc-500">Description</label>
          <textarea className={`${inputClass} h-20`} value={proj.description} onChange={(e) => onUpdate(proj.id, { description: e.target.value })} />
        </div>
      </div>
    </div>
  );
}
