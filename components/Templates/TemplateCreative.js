'use client';

import { useResumeStore } from '../../store/resumeStore';
import { getSkillName, formatDateRange } from './shared';

export default function TemplateCreative({ accentColor = '#0d9488', hiddenSections = [] }) {
  const { personalInfo, summary, experiences, education, skills, projects, languages } = useResumeStore();
  const isHidden = (s) => hiddenSections.includes(s);

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white flex text-sm">
      <aside className="w-[40%] p-6 text-white no-break" style={{ backgroundColor: accentColor }}>
        {personalInfo.photo ? (
          <img src={personalInfo.photo} alt="" className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-white/30" />
        ) : (
          <div className="w-24 h-24 rounded-full bg-white/20 mx-auto mb-4" />
        )}
        <h1 className="text-xl font-bold text-center">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-center text-white/80 text-sm mt-1">{personalInfo.title}</p>
        <div className="mt-6 space-y-2 text-xs text-white/90">
          {personalInfo.email && <p>{personalInfo.email}</p>}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          {personalInfo.location && <p>{personalInfo.location}</p>}
        </div>
        {!isHidden('skills') && skills && (
          <div className="mt-8">
            <h3 className="text-xs font-bold uppercase mb-2 opacity-80">Skills</h3>
            <div className="flex flex-wrap gap-1">
              {skills.technical?.map((s, i) => (
                <span key={i} className="text-xs bg-white/20 px-2 py-0.5 rounded">{getSkillName(s)}</span>
              ))}
            </div>
          </div>
        )}
        {!isHidden('languages') && languages?.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase mb-2 opacity-80">Languages</h3>
            {languages.map((l) => <p key={l.id} className="text-xs">{l.name}</p>)}
          </div>
        )}
      </aside>
      <main className="w-[60%] p-6 text-zinc-800 space-y-5">
        {!isHidden('summary') && summary && (
          <div className="no-break">
            <h3 className="font-bold text-sm mb-2" style={{ color: accentColor }}>About</h3>
            <p className="text-xs leading-relaxed">{summary}</p>
          </div>
        )}
        {!isHidden('experience') && experiences?.length > 0 && (
          <div className="no-break">
            <h3 className="font-bold text-sm mb-3" style={{ color: accentColor }}>Experience</h3>
            {experiences.map((exp) => (
              <div key={exp.id} className="mb-4">
                <p className="font-semibold">{exp.title}</p>
                <p className="text-xs text-zinc-500">{exp.company} · {formatDateRange(exp)}</p>
                <ul className="mt-1 space-y-0.5">
                  {(exp.bullets || []).filter(Boolean).map((b, i) => (
                    <li key={i} className="text-xs list-disc ml-4">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {!isHidden('education') && education?.length > 0 && (
          <div className="no-break">
            <h3 className="font-bold text-sm mb-2" style={{ color: accentColor }}>Education</h3>
            {education.map((e) => (
              <p key={e.id} className="text-xs mb-2">{e.institution} — {e.degreeType} {e.field}</p>
            ))}
          </div>
        )}
        {!isHidden('projects') && projects?.length > 0 && (
          <div className="no-break">
            <h3 className="font-bold text-sm mb-2" style={{ color: accentColor }}>Projects</h3>
            {projects.map((p) => (
              <p key={p.id} className="text-xs mb-2"><strong>{p.name}</strong> — {p.description}</p>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
