'use client';

import { useResumeStore } from '../../store/resumeStore';
import { getFontClass } from './shared';
import { OrderedSections } from './ResumeSections';

function Section({ title, children, accentColor }) {
  return (
    <div className="mb-2 no-break">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">{title}</h2>
      {children}
    </div>
  );
}

export default function TemplateMinimal({
  accentColor = '#171717',
  fontFamily = 'inter',
  hiddenSections = [],
  activeSections = ['summary', 'experience', 'education', 'skills'],
}) {
  const { personalInfo } = useResumeStore();
  const font = getFontClass(fontFamily);

  return (
    <div className={`w-[210mm] min-h-[297mm] bg-white text-zinc-900 p-12 text-sm ${font}`}>
      <header className="mb-8 no-break text-center">
        <h1 className="text-3xl font-light tracking-wide">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="mt-2 text-zinc-500">{personalInfo.title}</p>
        <p className="mt-3 text-xs text-zinc-400">
          {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(' · ')}
        </p>
      </header>
      <hr className="my-6 border-zinc-200" />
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
