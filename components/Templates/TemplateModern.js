'use client';

import { useResumeStore } from '../../store/resumeStore';
import { getFontClass } from './shared';
import {
  OrderedSections,
  SIDEBAR_SECTIONS,
  SkillsSection,
  EducationSection,
  LanguagesSection,
  getVisibleSections,
} from './ResumeSections';

function MainBlock({ title, children, color }) {
  return (
    <div className="no-break">
      <h3
        className="text-xs font-bold uppercase tracking-wider mb-2 pb-1 border-b"
        style={{ color, borderColor: `${color}40` }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

function SidebarBlock({ title, children, color }) {
  return (
    <div className="no-break">
      <h3
        className="text-xs font-bold uppercase tracking-wider mb-2 pb-1 border-b"
        style={{ color, borderColor: `${color}40` }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

function ContactBlock({ personalInfo, accentColor }) {
  const items = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.portfolio,
  ].filter(Boolean);

  return (
    <SidebarBlock title="Contact" color={accentColor}>
      <div className="space-y-1 text-xs text-zinc-600">
        {items.map((item, i) => (
          <p key={i} className="break-all">{item}</p>
        ))}
      </div>
      {personalInfo.photo && (
        <img src={personalInfo.photo} alt="" className="w-16 h-16 rounded-full object-cover mt-3" />
      )}
    </SidebarBlock>
  );
}

export default function TemplateModern({
  accentColor = '#6965db',
  fontFamily = 'inter',
  hiddenSections = [],
  activeSections = ['summary', 'experience', 'education', 'skills'],
}) {
  const data = useResumeStore();
  const font = getFontClass(fontFamily);
  const visible = getVisibleSections(activeSections, hiddenSections);
  const sidebarOrder = visible.filter((s) => SIDEBAR_SECTIONS.includes(s));

  const renderSidebarSection = (sectionId) => {
    const props = { Block: SidebarBlock, accentColor };
    switch (sectionId) {
      case 'skills':
        return <SkillsSection key={sectionId} skills={data.skills} {...props} />;
      case 'languages':
        return <LanguagesSection key={sectionId} languages={data.languages} {...props} />;
      case 'education':
        return <EducationSection key={sectionId} education={data.education} {...props} />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`w-[210mm] min-h-[297mm] bg-white text-zinc-800 text-sm ${font}`}
      style={{
        fontFamily:
          fontFamily === 'georgia'
            ? 'Georgia, serif'
            : fontFamily === 'mono'
              ? 'JetBrains Mono, monospace'
              : 'Inter, sans-serif',
      }}
    >
      <header className="px-8 py-6 text-white no-break" style={{ backgroundColor: accentColor }}>
        <h1 className="text-2xl font-bold">{data.personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-white/90 mt-1">{data.personalInfo.title || 'Professional Title'}</p>
      </header>
      <div className="flex">
        <aside className="w-[35%] p-6 border-r border-zinc-100 space-y-5 no-break">
          <ContactBlock personalInfo={data.personalInfo} accentColor={accentColor} />
          {sidebarOrder.map(renderSidebarSection)}
        </aside>
        <main className="w-[65%] p-6 space-y-5">
          <OrderedSections
            activeSections={activeSections}
            hiddenSections={hiddenSections}
            accentColor={accentColor}
            Block={MainBlock}
            excludeSections={SIDEBAR_SECTIONS}
          />
        </main>
      </div>
    </div>
  );
}
