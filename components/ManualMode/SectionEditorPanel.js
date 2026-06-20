'use client';

import { useResumeStore } from '../../store/resumeStore';
import PersonalEditor from './SectionEditors/PersonalEditor';
import SummaryEditor from './SectionEditors/SummaryEditor';
import ExperienceEditor from './SectionEditors/ExperienceEditor';
import EducationEditor from './SectionEditors/EducationEditor';
import SkillsEditor from './SectionEditors/SkillsEditor';
import ProjectsEditor from './SectionEditors/ProjectsEditor';
import CertificationsEditor from './SectionEditors/CertificationsEditor';
import LanguagesEditor from './SectionEditors/LanguagesEditor';
import AwardsEditor from './SectionEditors/AwardsEditor';
import VolunteerEditor from './SectionEditors/VolunteerEditor';
import CoursesEditor from './SectionEditors/CoursesEditor';
import ReferencesEditor from './SectionEditors/ReferencesEditor';
import CustomSectionEditor from './SectionEditors/CustomSectionEditor';
const EDITORS = {
  summary: SummaryEditor,
  experience: ExperienceEditor,
  education: EducationEditor,
  skills: SkillsEditor,
  projects: ProjectsEditor,
  certifications: CertificationsEditor,
  languages: LanguagesEditor,
  awards: AwardsEditor,
  volunteer: VolunteerEditor,
  courses: CoursesEditor,
  references: ReferencesEditor,
  social: PersonalEditor,
};

export default function SectionEditorPanel() {
  const activeEditorSection = useResumeStore((s) => s.activeEditorSection);

  if (!activeEditorSection) {
    return <PersonalEditor />;
  }

  if (activeEditorSection.startsWith('custom-')) {
    return <CustomSectionEditor sectionId={activeEditorSection} />;
  }

  const Editor = EDITORS[activeEditorSection];
  if (!Editor) {
    return (
      <div className="p-8 text-center text-zinc-500">
        Select a section to edit
      </div>
    );
  }

  return <Editor />;
}
