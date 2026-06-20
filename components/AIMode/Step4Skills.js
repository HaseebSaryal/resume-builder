'use client';

import { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import AIButton from '../AI/AIButton';
import { useToast } from '../Providers/ToastProvider';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const SOFT_SKILLS = [
  'Communication', 'Leadership', 'Teamwork', 'Problem Solving',
  'Time Management', 'Adaptability', 'Critical Thinking', 'Creativity',
  'Conflict Resolution', 'Emotional Intelligence',
];

const SUGGESTED_BY_ROLE = {
  developer: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Git', 'REST APIs', 'SQL', 'CSS'],
  designer: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping', 'Wireframing', 'Design Systems'],
  default: ['JavaScript', 'Python', 'React', 'SQL', 'Git', 'Agile', 'Communication'],
};

const POPULAR_TOOLS = ['VS Code', 'Git', 'Docker', 'Jira', 'Figma', 'Slack', 'AWS', 'Postman'];

function TagInput({ tags, onAdd, onRemove, placeholder }) {
  const [input, setInput] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      onAdd(input.trim());
      setInput('');
    }
  };

  return (
    <div>
      <input
        className={inputClass}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
      />
      <div className="flex flex-wrap gap-1 mt-2">
        {tags.map((tag, i) => (
          <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#6965db]/10 text-[#6965db] text-xs">
            {typeof tag === 'string' ? tag : tag.name}
            <button onClick={() => onRemove(i)} className="hover:text-red-500">×</button>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Step4Skills() {
  const { skills, setSkills, personalInfo, targetRole, industry } = useResumeStore();
  const [aiLoading, setAiLoading] = useState(false);
  const { showToast } = useToast();
  const title = personalInfo.title?.toLowerCase() || '';
  const suggested = title.includes('design')
    ? SUGGESTED_BY_ROLE.designer
    : title.includes('dev') || title.includes('engineer')
      ? SUGGESTED_BY_ROLE.developer
      : SUGGESTED_BY_ROLE.default;

  const handleAISuggest = async () => {
    const jobTitle = targetRole || personalInfo.title;
    if (!jobTitle) {
      showToast('Add a job title or target role first', 'error');
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch('/api/suggest-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle, industry }),
      });
      const data = await res.json();
      if (data.skills) {
        const technical = [
          ...skills.technical,
          ...(data.skills.technical || [])
            .filter((s) => !skills.technical.some((t) => (typeof t === 'string' ? t : t.name) === s))
            .map((s) => ({ name: s, level: 'Intermediate' })),
        ];
        const soft = [...new Set([...skills.soft, ...(data.skills.soft || [])])];
        const tools = [...new Set([...skills.tools, ...(data.skills.tools || [])])];
        setSkills({ technical, soft, tools });
        showToast(data.cached ? 'Skills loaded from cache!' : 'AI skills suggested!');
      }
    } catch {
      showToast('Failed to suggest skills', 'error');
    } finally {
      setAiLoading(false);
    }
  };

  const addTechnical = (name) => {
    if (!skills.technical.some((s) => (typeof s === 'string' ? s : s.name) === name)) {
      setSkills({ technical: [...skills.technical, { name, level: 'Intermediate' }] });
    }
  };

  const toggleSoft = (skill) => {
    const soft = skills.soft.includes(skill)
      ? skills.soft.filter((s) => s !== skill)
      : [...skills.soft, skill];
    setSkills({ soft });
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Skills</h2>
        <AIButton onClick={handleAISuggest} loading={aiLoading} label="Suggest with AI" />
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Technical Skills</label>
        <p className="text-xs text-zinc-500 mb-2">Type + Enter to add</p>
        <TagInput
          tags={skills.technical}
          placeholder="Add skill..."
          onAdd={(name) => addTechnical(name)}
          onRemove={(i) => setSkills({ technical: skills.technical.filter((_, idx) => idx !== i) })}
        />
        <div className="flex flex-wrap gap-1 mt-2">
          {suggested.map((s) => (
            <button key={s} onClick={() => addTechnical(s)} className="text-xs px-2 py-1 rounded-full border border-zinc-200 dark:border-zinc-600 hover:bg-[#6965db]/10 hover:border-[#6965db]">
              + {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Soft Skills</label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {SOFT_SKILLS.map((skill) => (
            <label key={skill} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={skills.soft.includes(skill)} onChange={() => toggleSoft(skill)} />
              {skill}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Tools & Technologies</label>
        <TagInput
          tags={skills.tools}
          placeholder="Add tool..."
          onAdd={(name) => setSkills({ tools: [...skills.tools, name] })}
          onRemove={(i) => setSkills({ tools: skills.tools.filter((_, idx) => idx !== i) })}
        />
        <div className="flex flex-wrap gap-1 mt-2">
          {POPULAR_TOOLS.map((t) => (
            <button
              key={t}
              onClick={() => !skills.tools.includes(t) && setSkills({ tools: [...skills.tools, t] })}
              className="text-xs px-2 py-1 rounded-full border border-zinc-200 dark:border-zinc-600 hover:bg-[#6965db]/10"
            >
              + {t}
            </button>
          ))}
        </div>
      </div>

      <LanguagesSection />
    </div>
  );
}

function LanguagesSection() {
  const { languages, addLanguage, updateLanguage, removeLanguage } = useResumeStore();
  const PROFICIENCIES = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium">Languages</label>
        <button onClick={addLanguage} className="text-xs text-[#6965db]">+ Add Language</button>
      </div>
      {languages.map((lang) => (
        <div key={lang.id} className="flex gap-2 mb-2">
          <input
            className={`${inputClass} flex-1`}
            placeholder="Language"
            value={lang.name}
            onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
          />
          <select
            className={inputClass}
            value={lang.proficiency}
            onChange={(e) => updateLanguage(lang.id, { proficiency: e.target.value })}
          >
            {PROFICIENCIES.map((p) => <option key={p}>{p}</option>)}
          </select>
          <button onClick={() => removeLanguage(lang.id)} className="text-red-500 px-2">×</button>
        </div>
      ))}
    </div>
  );
}
