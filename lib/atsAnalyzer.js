const ACTION_VERBS = [
  'achieved', 'built', 'created', 'delivered', 'designed', 'developed', 'drove',
  'enhanced', 'established', 'executed', 'generated', 'implemented', 'improved',
  'increased', 'launched', 'led', 'managed', 'optimized', 'produced', 'reduced',
  'spearheaded', 'streamlined', 'transformed',
];

const QUANTIFIER_PATTERN = /\d+%?|\$[\d,]+|[\d,]+\+?|\b\d+k\b/i;

function extractKeywords(text) {
  if (!text?.trim()) return [];
  const words = text
    .toLowerCase()
    .replace(/[^\w\s+#.-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'you', 'your', 'will', 'our', 'are', 'this',
    'that', 'from', 'have', 'has', 'been', 'able', 'work', 'team', 'role',
  ]);
  const freq = {};
  words.forEach((w) => {
    if (!stopWords.has(w)) freq[w] = (freq[w] || 0) + 1;
  });
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 40)
    .map(([word]) => word);
}

function getResumeText(resumeData) {
  const parts = [
    resumeData.summary,
    resumeData.personalInfo?.title,
    ...(resumeData.experiences || []).flatMap((e) => [
      e.title, e.company, e.description, ...(e.bullets || []),
    ]),
    ...(resumeData.education || []).flatMap((e) => [e.institution, e.field, e.degreeType]),
    ...(resumeData.skills?.technical || []).map((s) => (typeof s === 'string' ? s : s.name)),
    ...(resumeData.skills?.soft || []),
    ...(resumeData.skills?.tools || []),
    ...(resumeData.projects || []).flatMap((p) => [p.name, p.description, ...(p.technologies || [])]),
  ];
  return parts.filter(Boolean).join(' ').toLowerCase();
}

function getAllBullets(resumeData) {
  return (resumeData.experiences || []).flatMap((e) =>
    (e.bullets?.length ? e.bullets : e.description ? [e.description] : []).filter(Boolean)
  );
}

export function analyzeATS(resumeData, jobDescription = '') {
  const issues = [];
  const suggestions = [];
  const breakdown = {};
  let score = 0;

  const { personalInfo } = resumeData;

  // Contact completeness (15 pts)
  let contactScore = 0;
  if (personalInfo?.fullName) contactScore += 4;
  else issues.push('Missing full name');
  if (personalInfo?.email) contactScore += 4;
  else issues.push('Missing email address');
  if (personalInfo?.phone) contactScore += 3;
  else suggestions.push('Add a phone number for better ATS parsing');
  if (personalInfo?.location) contactScore += 2;
  else suggestions.push('Add your location (city, state/country)');
  if (personalInfo?.title) contactScore += 2;
  else suggestions.push('Add a professional title/headline');
  breakdown.contact = contactScore;
  score += contactScore;

  // Summary (15 pts)
  let summaryScore = 0;
  const summaryLen = resumeData.summary?.trim().length || 0;
  if (summaryLen >= 150 && summaryLen <= 450) summaryScore += 10;
  else if (summaryLen > 0) {
    summaryScore += 5;
    suggestions.push('Aim for a 150–400 character professional summary');
  } else {
    issues.push('Missing professional summary');
    suggestions.push('Add a summary tailored to your target role');
  }
  if (resumeData.targetRole && resumeData.summary?.toLowerCase().includes(resumeData.targetRole.toLowerCase().split(' ')[0])) {
    summaryScore += 5;
  } else if (resumeData.targetRole) {
    suggestions.push(`Include keywords from your target role: "${resumeData.targetRole}"`);
  }
  breakdown.summary = summaryScore;
  score += summaryScore;

  // Experience (25 pts)
  let expScore = 0;
  const experiences = resumeData.experiences || [];
  const bullets = getAllBullets(resumeData);

  if (experiences.length >= 1) expScore += 5;
  else issues.push('No work experience listed');

  if (experiences.length >= 2) expScore += 3;

  const bulletsWithMetrics = bullets.filter((b) => QUANTIFIER_PATTERN.test(b));
  if (bullets.length > 0) {
    const metricRatio = bulletsWithMetrics.length / bullets.length;
    expScore += Math.round(metricRatio * 10);
    if (metricRatio < 0.4) {
      suggestions.push('Quantify achievements with numbers, percentages, or dollar amounts');
    }
  } else {
    suggestions.push('Add bullet points with action verbs and measurable results');
  }

  const bulletsWithVerbs = bullets.filter((b) =>
    ACTION_VERBS.some((v) => b.toLowerCase().startsWith(v))
  );
  if (bullets.length > 0 && bulletsWithVerbs.length / bullets.length < 0.5) {
    suggestions.push('Start bullet points with strong action verbs (Led, Built, Increased...)');
  } else if (bullets.length > 0) {
    expScore += 4;
  }

  if (experiences.every((e) => e.title && e.company)) expScore += 3;
  else suggestions.push('Ensure each experience has both job title and company name');

  breakdown.experience = Math.min(expScore, 25);
  score += breakdown.experience;

  // Skills (15 pts)
  let skillsScore = 0;
  const techCount = resumeData.skills?.technical?.length || 0;
  const toolsCount = resumeData.skills?.tools?.length || 0;
  if (techCount >= 5) skillsScore += 8;
  else if (techCount >= 2) skillsScore += 4;
  else {
    issues.push('Too few technical skills listed');
    suggestions.push('Add at least 5–8 relevant technical skills');
  }
  if (toolsCount >= 3) skillsScore += 4;
  if ((resumeData.skills?.soft?.length || 0) >= 3) skillsScore += 3;
  breakdown.skills = Math.min(skillsScore, 15);
  score += breakdown.skills;

  // Education (10 pts)
  let eduScore = 0;
  if ((resumeData.education || []).length > 0) {
    eduScore += 7;
    if (resumeData.education.every((e) => e.institution && e.degreeType)) eduScore += 3;
  } else {
    suggestions.push('Add education section if applicable');
  }
  breakdown.education = eduScore;
  score += eduScore;

  // Format compatibility (10 pts)
  let formatScore = 10;
  if (personalInfo?.photo) {
    formatScore -= 2;
    suggestions.push('Some ATS systems struggle with photos — consider hiding for ATS submissions');
  }
  if (summaryLen > 600) {
    formatScore -= 2;
    issues.push('Summary is too long for ATS parsing');
  }
  const hasSections = ['experience', 'skills', 'education'].every(
    (s) =>
      (s === 'experience' && experiences.length > 0) ||
      (s === 'skills' && techCount > 0) ||
      (s === 'education' && (resumeData.education || []).length > 0)
  );
  if (!hasSections) formatScore -= 3;
  breakdown.format = Math.max(formatScore, 0);
  score += breakdown.format;

  // Keyword matching (10 pts bonus if job description provided)
  let keywordMatch = null;
  if (jobDescription?.trim()) {
    const jdKeywords = extractKeywords(jobDescription);
    const resumeText = getResumeText(resumeData);
    const matched = jdKeywords.filter((kw) => resumeText.includes(kw));
    const missing = jdKeywords.filter((kw) => !resumeText.includes(kw)).slice(0, 15);
    const matchPct = jdKeywords.length ? Math.round((matched.length / jdKeywords.length) * 100) : 0;
    const kwScore = Math.round((matchPct / 100) * 10);
    breakdown.keywords = kwScore;
    score += kwScore;
    keywordMatch = { matched, missing, matchPercentage: matchPct };
    if (missing.length > 0) {
      suggestions.push(`Add missing keywords: ${missing.slice(0, 5).join(', ')}`);
    }
  }

  return {
    score: Math.min(Math.round(score), 100),
    breakdown,
    issues,
    suggestions: [...new Set(suggestions)].slice(0, 8),
    keywordMatch,
    formatChecks: {
      hasContactInfo: Boolean(personalInfo?.email && personalInfo?.fullName),
      hasSummary: summaryLen > 0,
      hasQuantifiedBullets: bullets.some((b) => QUANTIFIER_PATTERN.test(b)),
      hasActionVerbs: bullets.some((b) => ACTION_VERBS.some((v) => b.toLowerCase().startsWith(v))),
      sectionCount: [
        experiences.length > 0,
        techCount > 0,
        (resumeData.education || []).length > 0,
      ].filter(Boolean).length,
    },
  };
}

export function getScoreColor(score) {
  if (score >= 80) return '#16a34a';
  if (score >= 60) return '#ca8a04';
  if (score >= 40) return '#ea580c';
  return '#dc2626';
}

export function getScoreLabel(score) {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Work';
}

export function calculateCompletion(resumeData) {
  const checks = [
    Boolean(resumeData.personalInfo?.fullName),
    Boolean(resumeData.personalInfo?.email),
    Boolean(resumeData.personalInfo?.title),
    Boolean(resumeData.summary?.trim()),
    (resumeData.experiences || []).length > 0,
    (resumeData.experiences || []).some((e) => e.bullets?.some(Boolean) || e.description),
    (resumeData.skills?.technical?.length || 0) >= 3,
    (resumeData.education || []).length > 0,
    Boolean(resumeData.targetRole),
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
