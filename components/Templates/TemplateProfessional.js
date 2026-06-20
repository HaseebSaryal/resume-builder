'use client';

import { useResumeStore } from '../../store/resumeStore';
import { OrderedSections } from './ResumeSections';

function Block({ title, children, color }) {
  return (
    <div className="mb-6 no-break">
      <h2
        className="text-sm font-bold uppercase tracking-wide pb-1 mb-3 border-b"
        style={{ color, borderColor: color }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function TemplateProfessional({
  accentColor = '#1e3a5f',
  fontFamily = 'georgia',
  hiddenSections = [],
  activeSections = ['summary', 'experience', 'education', 'skills'],
}) {
  const { personalInfo } = useResumeStore();

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white text-zinc-800 p-10" style={{ fontFamily: 'Georgia, serif' }}>
      <header
        className="flex justify-between items-start border-b-2 pb-4 mb-6 no-break"
        style={{ borderColor: accentColor }}
      >
        <div>
          <h1 className="text-3xl font-bold" style={{ color: accentColor }}>
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-lg mt-1 italic">{personalInfo.title}</p>
        </div>
        <div className="text-right text-sm text-zinc-600">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.location}</p>
        </div>
      </header>
      <OrderedSections
        activeSections={activeSections}
        hiddenSections={hiddenSections}
        accentColor={accentColor}
        Block={Block}
        compactSkills
      />
    </div>
  );
}
