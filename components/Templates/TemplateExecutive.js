'use client';

import { useResumeStore } from '../../store/resumeStore';
import { OrderedSections } from './ResumeSections';

function Section({ title, children, color }) {
  return (
    <div className="mb-2 no-break">
      <h2 className="text-xs font-normal tracking-[0.3em] uppercase text-center mb-6" style={{ color }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function TemplateExecutive({
  accentColor = '#2d2d2d',
  hiddenSections = [],
  activeSections = ['summary', 'experience', 'education', 'skills'],
}) {
  const { personalInfo } = useResumeStore();

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white text-zinc-800 p-14 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
      <header className="text-center mb-10 no-break">
        <h1 className="text-4xl font-normal tracking-[0.2em] uppercase" style={{ color: accentColor }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="mt-3 text-lg tracking-wide text-zinc-500">{personalInfo.title}</p>
        <hr className="mt-6 border-zinc-300" />
        <p className="mt-4 text-xs tracking-widest text-zinc-400 uppercase">
          {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join('  ·  ')}
        </p>
      </header>
      <OrderedSections
        activeSections={activeSections}
        hiddenSections={hiddenSections}
        accentColor={accentColor}
        Block={Section}
        compactSkills
      />
    </div>
  );
}
