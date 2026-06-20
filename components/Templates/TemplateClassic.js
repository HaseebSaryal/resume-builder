'use client';

import { useResumeStore } from '../../store/resumeStore';
import { getFontClass } from './shared';
import { OrderedSections } from './ResumeSections';

function Section({ title, children, accentColor }) {
  return (
    <div className="mb-5 no-break">
      <h2
        className="text-sm font-bold uppercase tracking-wider mb-2 pb-1 border-b"
        style={{ color: accentColor, borderColor: `${accentColor}60` }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function TemplateClassic({
  accentColor = '#1a365d',
  fontFamily = 'inter',
  hiddenSections = [],
  activeSections = ['summary', 'experience', 'education', 'skills'],
}) {
  const { personalInfo } = useResumeStore();
  const font = getFontClass(fontFamily);
  const serif = fontFamily === 'georgia' ? 'Georgia, serif' : 'Times New Roman, serif';

  return (
    <div
      className={`w-[210mm] min-h-[297mm] bg-white text-zinc-900 text-sm ${font}`}
      style={{ fontFamily: serif }}
    >
      <div className="px-12 py-10">
        <header className="text-center mb-6 no-break">
          <h1 className="text-3xl font-bold tracking-wide uppercase" style={{ color: accentColor }}>
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="mt-1 text-base italic text-zinc-600">{personalInfo.title || 'Professional Title'}</p>
          <div className="mt-3 text-xs text-zinc-500 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin]
              .filter(Boolean)
              .map((item, i) => (
                <span key={i}>{item}</span>
              ))}
          </div>
          <hr className="mt-5 border-t-2" style={{ borderColor: accentColor }} />
        </header>
        <OrderedSections
          activeSections={activeSections}
          hiddenSections={hiddenSections}
          accentColor={accentColor}
          Block={Section}
          compactSkills
        />
      </div>
    </div>
  );
}
