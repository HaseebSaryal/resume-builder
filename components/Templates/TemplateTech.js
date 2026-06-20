'use client';

import { useResumeStore } from '../../store/resumeStore';
import { getSkillName, formatDateRange, PROFICIENCY_LEVELS } from './shared';

export default function TemplateTech({ accentColor = '#1a1a2e', hiddenSections = [] }) {
  const { personalInfo, summary, experiences, education, skills, projects } = useResumeStore();
  const isHidden = (s) => hiddenSections.includes(s);
  const headerBg = accentColor === '#6965db' ? '#1a1a2e' : accentColor;

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white text-sm">
      <header className="px-8 py-5 text-white no-break font-mono" style={{ backgroundColor: headerBg }}>
        <h1 className="text-2xl font-bold font-mono">{personalInfo.fullName || 'developer.name'}</h1>
        <p className="text-green-400 font-mono text-sm mt-1">// {personalInfo.title || 'role'}</p>
        <p className="text-zinc-400 text-xs mt-2 font-mono">
          {[personalInfo.email, personalInfo.github, personalInfo.location].filter(Boolean).join(' | ')}
        </p>
      </header>
      <div className="flex p-6 gap-6">
        <aside className="w-1/3 space-y-4">
          {!isHidden('skills') && skills && (
            <div className="no-break">
              <h3 className="font-mono text-xs text-green-600 mb-2">&gt; skills[]</h3>
              {skills.technical?.map((s, i) => {
                const name = getSkillName(s);
                const level = typeof s === 'object' && s.level ? (s.level === 'Expert' ? 90 : s.level === 'Intermediate' ? 60 : 30) : 70;
                return (
                  <div key={i} className="mb-2">
                    <div className="flex justify-between text-xs"><span>{name}</span></div>
                    <div className="h-1.5 bg-zinc-200 rounded mt-1">
                      <div className="h-full bg-green-500 rounded" style={{ width: `${level}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {!isHidden('education') && education?.length > 0 && (
            <div className="no-break">
              <h3 className="font-mono text-xs text-green-600 mb-2">&gt; education[]</h3>
              {education.map((e) => (
                <p key={e.id} className="text-xs mb-2">{e.institution}<br /><span className="text-zinc-500">{e.degreeType} {e.field}</span></p>
              ))}
            </div>
          )}
        </aside>
        <main className="w-2/3 space-y-4">
          {!isHidden('summary') && summary && (
            <div className="no-break">
              <h3 className="font-mono text-xs text-green-600 mb-1">&gt; summary</h3>
              <p className="text-xs text-zinc-700">{summary}</p>
            </div>
          )}
          {!isHidden('experience') && experiences?.length > 0 && (
            <div className="no-break">
              <h3 className="font-mono text-xs text-green-600 mb-2">&gt; experience[]</h3>
              {experiences.map((exp) => (
                <div key={exp.id} className="mb-4 border-l-2 border-green-500 pl-3">
                  <p className="font-semibold text-sm">{exp.title} @ {exp.company}</p>
                  <p className="text-xs text-zinc-400 font-mono">{formatDateRange(exp)}</p>
                  <ul className="mt-1 space-y-0.5">
                    {(exp.bullets || []).filter(Boolean).map((b, i) => (
                      <li key={i} className="text-xs text-zinc-600">→ {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {!isHidden('projects') && projects?.length > 0 && (
            <div className="no-break">
              <h3 className="font-mono text-xs text-green-600 mb-2">&gt; projects[]</h3>
              {projects.map((p) => (
                <div key={p.id} className="mb-2">
                  <p className="font-semibold text-sm">{p.name}</p>
                  <p className="text-xs text-zinc-500">{p.technologies?.join(' · ')}</p>
                  <p className="text-xs">{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
