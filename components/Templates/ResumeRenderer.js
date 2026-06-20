'use client';

import { useResumeStore } from '../../store/resumeStore';
import TemplateClassic from './TemplateClassic';
import TemplateModern from './TemplateModern';
import TemplateMinimal from './TemplateMinimal';
import TemplateProfessional from './TemplateProfessional';
import TemplateCreative from './TemplateCreative';
import TemplateTech from './TemplateTech';
import TemplateExecutive from './TemplateExecutive';
import { AnimatePresence, motion } from 'framer-motion';

const TEMPLATES = {
  // Original 7 templates
  modern: TemplateModern,
  classic: TemplateClassic,
  minimal: TemplateMinimal,
  professional: TemplateProfessional,
  creative: TemplateCreative,
  tech: TemplateTech,
  executive: TemplateExecutive,
  
  // 🔥 New templates (mapped to existing similar styles)
  corporate: TemplateProfessional,
  elegant: TemplateModern,
  compact: TemplateMinimal,
  bold: TemplateCreative,
  stylish: TemplateCreative,
  developer: TemplateTech,
  academic: TemplateClassic,
};

export default function ResumeRenderer({ id = 'resume-preview-content' }) {
  const activeTemplate = useResumeStore((s) => s.activeTemplate);
  const zoom = useResumeStore((s) => s.zoom);
  const fontFamily = useResumeStore((s) => s.fontFamily);
  const accentColor = useResumeStore((s) => s.accentColor);
  const hiddenSections = useResumeStore((s) => s.hiddenSections);
  const activeSections = useResumeStore((s) => s.activeSections);

  const Template = TEMPLATES[activeTemplate] || TemplateModern;

  return (
    <div
      id={id}
      className="resume-preview origin-top"
      style={{
        transform: `scale(${zoom / 100})`,
        transformOrigin: 'top center',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTemplate}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Template
            accentColor={accentColor}
            fontFamily={fontFamily}
            hiddenSections={hiddenSections}
            activeSections={activeSections}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}