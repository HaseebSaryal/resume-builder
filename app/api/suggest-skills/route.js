import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildSkillsSuggestPrompt } from '../../../lib/prompts';
import { rateLimit } from '../../../lib/rateLimiter';
import { getCached, setCache } from '../../../lib/aiCache';

const FALLBACK_SKILLS = {
  developer: {
    technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'REST APIs', 'SQL', 'Git', 'HTML/CSS', 'Testing', 'Agile'],
    soft: ['Communication', 'Problem Solving', 'Teamwork', 'Time Management', 'Adaptability'],
    tools: ['VS Code', 'Git', 'Docker', 'Jira', 'Postman', 'AWS'],
  },
  default: {
    technical: ['Project Management', 'Data Analysis', 'Microsoft Office', 'CRM', 'Reporting', 'Process Improvement'],
    soft: ['Communication', 'Leadership', 'Teamwork', 'Problem Solving', 'Time Management'],
    tools: ['Excel', 'Slack', 'Google Workspace', 'Salesforce', 'Asana'],
  },
};

export async function POST(request) {
  try {
    const limited = rateLimit(request);
    if (limited.limited) {
      return NextResponse.json(
        { error: `Rate limit exceeded. Try again in ${limited.retryAfter}s.` },
        { status: 429 }
      );
    }

    const { jobTitle, industry = 'tech' } = await request.json();
    if (!jobTitle?.trim()) {
      return NextResponse.json({ error: 'Job title is required' }, { status: 400 });
    }

    const cacheKey = `skills:${jobTitle}:${industry}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, skills: cached, cached: true });
    }

    try {
      const prompt = buildSkillsSuggestPrompt(jobTitle, industry);
      const text = await callGemini(prompt, { temperature: 0.5, maxTokens: 1024 });
      const skills = parseJsonResponse(text);
      setCache(cacheKey, skills);
      return NextResponse.json({ success: true, skills });
    } catch (aiError) {
      const isDev = /dev|engineer|software|frontend|backend|full.?stack/i.test(jobTitle);
      const skills = isDev ? FALLBACK_SKILLS.developer : FALLBACK_SKILLS.default;
      return NextResponse.json({ success: true, skills, fallback: true });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to suggest skills' },
      { status: 500 }
    );
  }
}
