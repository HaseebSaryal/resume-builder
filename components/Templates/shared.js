export function getSkillName(skill) {
  return typeof skill === 'string' ? skill : skill?.name || '';
}

export function getSkillLevel(skill) {
  return typeof skill === 'object' ? skill?.level : null;
}

export function formatDate(month, year) {
  if (!year) return '';
  return month ? `${month} ${year}` : year;
}

export function formatDateRange(exp) {
  const start = formatDate(exp.startMonth, exp.startYear);
  const end = exp.current ? 'Present' : formatDate(exp.endMonth, exp.endYear);
  if (!start) return end;
  return `${start} – ${end}`;
}

export const PROFICIENCY_LEVELS = {
  Native: 5,
  Fluent: 4,
  Advanced: 3,
  Intermediate: 2,
  Basic: 1,
};

export function getFontClass(fontFamily) {
  if (fontFamily === 'georgia') return 'font-georgia';
  if (fontFamily === 'mono') return 'font-mono';
  return 'font-inter';
}
