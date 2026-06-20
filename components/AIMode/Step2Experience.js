'use client';

import { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Plus, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { useToast } from '../Providers/ToastProvider';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Internship', 'Freelance'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function SortableExperience({ exp, onUpdate, onRemove, onImprove, onGenerateBullets }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: exp.id });
  const [improving, setImproving] = useState(false);
  const [generating, setGenerating] = useState(false);

  const style = { transform: CSS.Transform.toString(transform), transition };

  const handleImprove = async () => {
    setImproving(true);
    await onImprove(exp);
    setImproving(false);
  };

  const handleGenerateBullets = async () => {
    setGenerating(true);
    await onGenerateBullets(exp);
    setGenerating(false);
  };

  return (
    <div ref={setNodeRef} style={style} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 space-y-3">
      <div className="flex items-center gap-2">
        <button {...attributes} {...listeners} className="cursor-grab text-zinc-400"><GripVertical className="w-4 h-4" /></button>
        <span className="text-sm font-medium flex-1">Experience</span>
        <button onClick={() => onRemove(exp.id)} className="text-red-500 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-zinc-500">Company *</label>
          <input className={inputClass} value={exp.company} onChange={(e) => onUpdate(exp.id, { company: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-zinc-500">Job Title *</label>
          <input className={inputClass} value={exp.title} onChange={(e) => onUpdate(exp.id, { title: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-zinc-500">Employment Type</label>
          <select className={inputClass} value={exp.employmentType} onChange={(e) => onUpdate(exp.id, { employmentType: e.target.value })}>
            {EMPLOYMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-zinc-500">Location</label>
          <input className={inputClass} value={exp.location} onChange={(e) => onUpdate(exp.id, { location: e.target.value })} />
        </div>
        <div>
          <label className="text-xs text-zinc-500">Start Month/Year *</label>
          <div className="flex gap-2">
            <select className={inputClass} value={exp.startMonth} onChange={(e) => onUpdate(exp.id, { startMonth: e.target.value })}>
              <option value="">Month</option>
              {MONTHS.map((m) => <option key={m}>{m}</option>)}
            </select>
            <input className={inputClass} placeholder="Year" value={exp.startYear} onChange={(e) => onUpdate(exp.id, { startYear: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="text-xs text-zinc-500">End Month/Year</label>
          <div className="flex gap-2">
            <select className={inputClass} value={exp.endMonth} disabled={exp.current} onChange={(e) => onUpdate(exp.id, { endMonth: e.target.value })}>
              <option value="">Month</option>
              {MONTHS.map((m) => <option key={m}>{m}</option>)}
            </select>
            <input className={inputClass} placeholder="Year" disabled={exp.current} value={exp.endYear} onChange={(e) => onUpdate(exp.id, { endYear: e.target.value })} />
          </div>
          <label className="flex items-center gap-2 mt-2 text-xs">
            <input type="checkbox" checked={exp.current} onChange={(e) => onUpdate(exp.id, { current: e.target.checked })} />
            Currently Working
          </label>
        </div>
      </div>
      <div>
        <label className="text-xs text-zinc-500">Description (rough notes — AI will improve)</label>
        <textarea className={`${inputClass} h-24`} value={exp.description} onChange={(e) => onUpdate(exp.id, { description: e.target.value })} />
        <div className="flex flex-wrap gap-3 mt-2">
          <button
            onClick={handleImprove}
            disabled={improving || !exp.description}
            className="flex items-center gap-1 text-xs text-[#6965db] hover:underline disabled:opacity-50"
          >
            {improving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            AI Improve
          </button>
          <button
            onClick={handleGenerateBullets}
            disabled={generating || (!exp.title && !exp.description)}
            className="flex items-center gap-1 text-xs text-[#6965db] hover:underline disabled:opacity-50"
          >
            {generating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            Generate Bullets
          </button>
        </div>
        {(exp.bullets || []).filter(Boolean).length > 0 && (
          <ul className="mt-3 space-y-1">
            {exp.bullets.filter(Boolean).map((b, i) => (
              <li key={i} className="text-xs text-zinc-600 flex items-start gap-1">
                <span className="text-[#6965db]">•</span>
                <input
                  className="flex-1 bg-transparent border-b border-zinc-200 dark:border-zinc-600 text-xs py-0.5"
                  value={b}
                  onChange={(e) => {
                    const bullets = [...exp.bullets];
                    bullets[i] = e.target.value;
                    onUpdate(exp.id, { bullets });
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Step2Experience() {
  const { experiences, addExperience, updateExperience, removeExperience, reorderExperiences, targetRole } = useResumeStore();
  const { showToast } = useToast();
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleImprove = async (exp) => {
    try {
      const res = await fetch('/api/improve-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bullet: exp.description, title: exp.title, company: exp.company }),
      });
      const data = await res.json();
      if (data.bullet) {
        updateExperience(exp.id, { description: data.bullet, bullets: [data.bullet] });
        showToast('Experience improved!');
      }
    } catch {
      showToast('Failed to improve', 'error');
    }
  };

  const handleGenerateBullets = async (exp) => {
    try {
      const res = await fetch('/api/generate-bullets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experience: exp, targetRole, count: 4 }),
      });
      const data = await res.json();
      if (data.bullets?.length) {
        updateExperience(exp.id, { bullets: data.bullets });
        showToast('Bullets generated!');
      }
    } catch {
      showToast('Failed to generate bullets', 'error');
    }
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Work Experience</h2>
        {experiences.length < 10 && (
          <button onClick={addExperience} className="flex items-center gap-1 text-sm text-[#6965db] hover:underline">
            <Plus className="w-4 h-4" /> Add Experience
          </button>
        )}
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={({ active, over }) => {
          if (over && active.id !== over.id) {
            const oldIndex = experiences.findIndex((e) => e.id === active.id);
            const newIndex = experiences.findIndex((e) => e.id === over.id);
            reorderExperiences(arrayMove(experiences, oldIndex, newIndex));
          }
        }}
      >
        <SortableContext items={experiences.map((e) => e.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <SortableExperience key={exp.id} exp={exp} onUpdate={updateExperience} onRemove={removeExperience} onImprove={handleImprove} onGenerateBullets={handleGenerateBullets} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {experiences.length === 0 && (
        <p className="text-sm text-zinc-500 text-center py-8">No experience added yet. Click &quot;Add Experience&quot; to start.</p>
      )}
    </div>
  );
}
