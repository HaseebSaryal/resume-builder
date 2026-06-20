'use client';
import { useAIImprove } from '../../hooks/useAIImprove';
import { useResumeStore } from '../../store/resumeStore';
import { getSkillName, formatDateRange } from './shared';
import InlineEdit from '../Shared/InlineEdit';
import { useInlineEdit } from '../../hooks/useInlineEdit';

const SECTION_TITLES = {
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  languages: 'Languages',
  awards: 'Awards & Achievements',
  volunteer: 'Volunteer Work',
  courses: 'Courses & Training',
  references: 'References',
  social: 'Social Links',
};

export function getVisibleSections(activeSections, hiddenSections) {
  return (activeSections || []).filter((id) => !hiddenSections.includes(id));
}

export function SummarySection({ summary, Block, accentColor }) {
  const edit = useInlineEdit();
  const ai = useAIImprove();
  const getResumeData = useResumeStore((s) => s.getResumeData);
  
  if (!summary) return null;
  return (
    <Block title={SECTION_TITLES.summary} color={accentColor}>
      <div className="text-sm leading-relaxed text-zinc-700">
        <InlineEdit
          value={summary}
          onSave={(val) => edit.updateSummary(val)}
          aiImprove={async (text) => await ai.improveSummary(text, getResumeData())}
          multiline
          placeholder="Write your professional summary..."
        />
      </div>
    </Block>
  );
}

export function ExperienceSection({ experiences, Block, accentColor }) {
  const edit = useInlineEdit();
  const ai = useAIImprove();
  
  if (!experiences?.length) return null;
  return (
    <Block title={SECTION_TITLES.experience} color={accentColor}>
      {experiences.map((exp) => (
        <div key={exp.id} className="mb-4 no-break">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-sm">
                <InlineEdit
                  value={exp.title}
                  onSave={(val) => edit.updateExperienceField(exp.id, 'title', val)}
                  placeholder="Job Title"
                />
              </p>
              <p className="text-xs" style={{ color: accentColor }}>
                <InlineEdit
                  value={exp.company}
                  onSave={(val) => edit.updateExperienceField(exp.id, 'company', val)}
                  placeholder="Company"
                />
              </p>
            </div>
            <p className="text-xs text-zinc-500">{formatDateRange(exp)}</p>
          </div>
          <ul className="mt-2 space-y-1">
            {(exp.bullets || []).filter(Boolean).map((b, i) => (
              <li key={i} className="text-xs list-disc ml-4 text-zinc-700">
                <InlineEdit
                  value={b}
                  onSave={(val) => edit.updateExperienceBullet(exp.id, i, val)}
                  aiImprove={async (text) => await ai.improveBullet(text, {
                    title: exp.title,
                    company: exp.company,
                  })}
                  multiline
                  placeholder="Add achievement..."
                />
              </li>
            ))}
            {exp.description && !exp.bullets?.filter(Boolean).length && (
              <li className="text-xs list-disc ml-4 text-zinc-700">{exp.description}</li>
            )}
          </ul>
        </div>
      ))}
    </Block>
  );
}

export function EducationSection({ education, Block, accentColor }) {
  const edit = useInlineEdit();
  if (!education?.length) return null;
  return (
    <Block title={SECTION_TITLES.education} color={accentColor}>
      {education.map((e) => (
        <div key={e.id} className="mb-2 text-sm no-break">
          <p className="font-semibold">
            <InlineEdit
              value={e.institution}
              onSave={(val) => edit.updateEducationField(e.id, 'institution', val)}
              placeholder="Institution"
            />
          </p>
          <p>
            <InlineEdit
              value={e.degreeType}
              onSave={(val) => edit.updateEducationField(e.id, 'degreeType', val)}
              placeholder="Degree"
            />
            {' in '}
            <InlineEdit
              value={e.field}
              onSave={(val) => edit.updateEducationField(e.id, 'field', val)}
              placeholder="Field"
            />
          </p>
          <p className="text-xs text-zinc-500">
            <InlineEdit
              value={e.startYear}
              onSave={(val) => edit.updateEducationField(e.id, 'startYear', val)}
              placeholder="Start"
            />
            {' – '}
            <InlineEdit
              value={e.endYear}
              onSave={(val) => edit.updateEducationField(e.id, 'endYear', val)}
              placeholder="End"
            />
          </p>
        </div>
      ))}
    </Block>
  );
}

export function SkillsSection({ skills, Block, accentColor, compact = false }) {
  if (!skills) return null;
  const hasSkills =
    skills.technical?.length || skills.soft?.length || skills.tools?.length;
  if (!hasSkills) return null;

  if (compact) {
    return (
      <Block title={SECTION_TITLES.skills} color={accentColor}>
        <p className="text-sm text-zinc-600">
          {[
            ...(skills.technical?.map(getSkillName) || []),
            ...(skills.soft || []),
            ...(skills.tools || []),
          ].join(' · ')}
        </p>
      </Block>
    );
  }

  return (
    <Block title={SECTION_TITLES.skills} color={accentColor}>
      {skills.technical?.length > 0 && (
        <div className="mb-2">
          <p className="text-xs font-semibold text-zinc-500 mb-1">Technical</p>
          <div className="flex flex-wrap gap-1">
            {skills.technical.map((s, i) => (
              <span
                key={i}
                className="text-xs px-2 py-0.5 rounded"
                style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
              >
                {getSkillName(s)}
              </span>
            ))}
          </div>
        </div>
      )}
      {skills.soft?.length > 0 && (
        <p className="text-xs text-zinc-600">{skills.soft.join(' · ')}</p>
      )}
      {skills.tools?.length > 0 && (
        <p className="text-xs text-zinc-500 mt-1">{skills.tools.join(', ')}</p>
      )}
    </Block>
  );
}

export function ProjectsSection({ projects, Block, accentColor }) {
  const edit = useInlineEdit();
  const ai = useAIImprove();
  
  if (!projects?.length) return null;
  return (
    <Block title={SECTION_TITLES.projects} color={accentColor}>
      {projects.map((p) => (
        <div key={p.id} className="mb-3 no-break">
          <p className="font-semibold text-sm">
            <InlineEdit
              value={p.name}
              onSave={(val) => edit.updateProjectField(p.id, 'name', val)}
              placeholder="Project Name"
            />
          </p>
          <p className="text-xs text-zinc-600">
            <InlineEdit
              value={p.description}
              onSave={(val) => edit.updateProjectField(p.id, 'description', val)}
              aiImprove={async (text) => await ai.improveText(text, `Project: ${p.name}`)}
              multiline
              placeholder="Project description..."
            />
          </p>
          {p.technologies?.length > 0 && (
            <p className="text-xs text-zinc-400 mt-1">{p.technologies.join(' · ')}</p>
          )}
        </div>
      ))}
    </Block>
  );
}

export function CertificationsSection({ certifications, Block, accentColor }) {
  if (!certifications?.length) return null;
  return (
    <Block title={SECTION_TITLES.certifications} color={accentColor}>
      {certifications.map((c) => (
        <p key={c.id} className="text-sm mb-1">{c.name} — {c.issuer}</p>
      ))}
    </Block>
  );
}

export function LanguagesSection({ languages, Block, accentColor }) {
  if (!languages?.length) return null;
  return (
    <Block title={SECTION_TITLES.languages} color={accentColor}>
      {languages.map((l) => (
        <p key={l.id} className="text-xs">{l.name} — {l.proficiency}</p>
      ))}
    </Block>
  );
}

export function AwardsSection({ awards, Block, accentColor }) {
  if (!awards?.length) return null;
  return (
    <Block title={SECTION_TITLES.awards} color={accentColor}>
      {awards.map((a) => (
        <div key={a.id} className="mb-2 text-sm">
          <p className="font-semibold">{a.name}</p>
          <p className="text-xs text-zinc-500">{a.issuer} · {a.date}</p>
          {a.description && <p className="text-xs text-zinc-600">{a.description}</p>}
        </div>
      ))}
    </Block>
  );
}

export function VolunteerSection({ volunteer, Block, accentColor }) {
  if (!volunteer?.length) return null;
  return (
    <Block title={SECTION_TITLES.volunteer} color={accentColor}>
      {volunteer.map((v) => (
        <div key={v.id} className="mb-2 text-sm">
          <p className="font-semibold">{v.role} — {v.organization}</p>
          <p className="text-xs text-zinc-500">{v.duration}</p>
          {v.description && <p className="text-xs text-zinc-600">{v.description}</p>}
        </div>
      ))}
    </Block>
  );
}

export function CoursesSection({ courses, Block, accentColor }) {
  if (!courses?.length) return null;
  return (
    <Block title={SECTION_TITLES.courses} color={accentColor}>
      {courses.map((c) => (
        <p key={c.id} className="text-sm mb-1">{c.name} — {c.platform}</p>
      ))}
    </Block>
  );
}

export function ReferencesSection({ references, Block, accentColor }) {
  if (!references) return null;
  if (references.availableOnRequest && !references.items?.length) {
    return (
      <Block title={SECTION_TITLES.references} color={accentColor}>
        <p className="text-sm italic text-zinc-600">Available upon request</p>
      </Block>
    );
  }
  if (!references.items?.length) return null;
  return (
    <Block title={SECTION_TITLES.references} color={accentColor}>
      {references.items.map((r) => (
        <div key={r.id} className="mb-2 text-sm">
          <p className="font-semibold">{r.name}</p>
          <p className="text-xs text-zinc-500">{r.title}, {r.company}</p>
        </div>
      ))}
    </Block>
  );
}

export function SocialSection({ personalInfo, Block, accentColor }) {
  const links = [
    personalInfo.linkedin && { label: 'LinkedIn', value: personalInfo.linkedin },
    personalInfo.github && { label: 'GitHub', value: personalInfo.github },
    personalInfo.portfolio && { label: 'Portfolio', value: personalInfo.portfolio },
  ].filter(Boolean);
  if (!links.length) return null;
  return (
    <Block title={SECTION_TITLES.social} color={accentColor}>
      {links.map((l) => (
        <p key={l.label} className="text-xs text-zinc-600">{l.label}: {l.value}</p>
      ))}
    </Block>
  );
}

export function CustomSection({ sectionId, customSections, Block, accentColor }) {
  const id = sectionId.replace('custom-', '');
  const section = customSections.find((c) => c.id === id);
  if (!section) return null;
  return (
    <Block title={section.title} color={accentColor}>
      {(section.items || []).filter(Boolean).map((item, i) => (
        <p key={i} className="text-sm mb-1">{item}</p>
      ))}
    </Block>
  );
}

export function OrderedSections({
  activeSections,
  hiddenSections,
  accentColor,
  Block,
  excludeSections = [],
  compactSkills = false,
}) {
  const data = useResumeStore();
  const visible = getVisibleSections(activeSections, hiddenSections).filter(
    (id) => !excludeSections.includes(id)
  );

  const renderSection = (sectionId) => {
    const props = { Block, accentColor };

    if (sectionId.startsWith('custom-')) {
      return (
        <CustomSection
          key={sectionId}
          sectionId={sectionId}
          customSections={data.customSections}
          {...props}
        />
      );
    }

    switch (sectionId) {
      case 'summary':
        return <SummarySection key={sectionId} summary={data.summary} {...props} />;
      case 'experience':
        return <ExperienceSection key={sectionId} experiences={data.experiences} {...props} />;
      case 'education':
        return <EducationSection key={sectionId} education={data.education} {...props} />;
      case 'skills':
        return <SkillsSection key={sectionId} skills={data.skills} compact={compactSkills} {...props} />;
      case 'projects':
        return <ProjectsSection key={sectionId} projects={data.projects} {...props} />;
      case 'certifications':
        return <CertificationsSection key={sectionId} certifications={data.certifications} {...props} />;
      case 'languages':
        return <LanguagesSection key={sectionId} languages={data.languages} {...props} />;
      case 'awards':
        return <AwardsSection key={sectionId} awards={data.awards} {...props} />;
      case 'volunteer':
        return <VolunteerSection key={sectionId} volunteer={data.volunteer} {...props} />;
      case 'courses':
        return <CoursesSection key={sectionId} courses={data.courses} {...props} />;
      case 'references':
        return <ReferencesSection key={sectionId} references={data.references} {...props} />;
      case 'social':
        return <SocialSection key={sectionId} personalInfo={data.personalInfo} {...props} />;
      default:
        return null;
    }
  };

  return <>{visible.map(renderSection)}</>;
}

export const SIDEBAR_SECTIONS = ['skills', 'languages', 'education'];