import { FONTS } from '../../lib/templateConfig';

// 🔥 NEW: For multi-font support
export function getFontStack(fontFamily) {
  const font = FONTS.find((f) => f.id === fontFamily);
  return font ? font.stack : 'Inter, sans-serif';
}

// 🔥 KEEP: For backward compatibility
export function getFontClass(fontFamily) {
  return '';
}

export function getSkillName(skill) {
  return typeof skill === 'string' ? skill : skill?.name || '';
}

export function formatDateRange(item) {
  const start = [item.startMonth, item.startYear].filter(Boolean).join(' ');
  const end = item.current
    ? 'Present'
    : [item.endMonth, item.endYear].filter(Boolean).join(' ');
  if (!start && !end) return '';
  return `${start}${start && end ? ' – ' : ''}${end}`;
}

// 🔥 ADD BACK: Language proficiency levels
export const PROFICIENCY_LEVELS = [
  'Native',
  'Fluent',
  'Advanced',
  'Intermediate',
  'Basic',
];

// 🔥 ADD BACK: Skill levels (common usage)
export const SKILL_LEVELS = [
  'Expert',
  'Advanced',
  'Intermediate',
  'Beginner',
];

// 🔥 ADD BACK: Employment types
export const EMPLOYMENT_TYPES = [
  'Full-time',
  'Part-time',
  'Contract',
  'Freelance',
  'Internship',
  'Volunteer',
];

// 🔥 ADD BACK: Degree types
export const DEGREE_TYPES = [
  'BS', 'BA', 'BBA', 'BSc', 'BFA',
  'MS', 'MA', 'MBA', 'MSc', 'MFA',
  'PhD', 'MD', 'JD',
  'Associate', 'Diploma', 'Certificate',
];