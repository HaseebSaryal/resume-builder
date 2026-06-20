import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildCoverLetterPrompt } from '../../../lib/prompts';
import { rateLimit } from '../../../lib/rateLimiter';
import { getCached, setCache } from '../../../lib/aiCache';

function fallbackCoverLetter(resumeData, options) {
  const name = resumeData.personalInfo?.fullName || 'Applicant';
  const role = resumeData.targetRole || resumeData.personalInfo?.title || 'the position';
  const company = options.companyName || 'your company';
  return {
    greeting: `Dear ${options.hiringManager || 'Hiring Manager'},`,
    opening: `I am writing to express my strong interest in the ${role} position at ${company}. With my background and proven track record, I am confident I would be a valuable addition to your team.`,
    body: `${resumeData.summary || `As an experienced professional, I have consistently delivered results and contributed to team success.`}\n\nMy experience aligns well with the requirements outlined in your job posting, and I am eager to bring my skills to ${company}.`,
    closing: `Thank you for considering my application. I look forward to discussing how my experience can contribute to ${company}'s goals.`,
    signOff: 'Sincerely,',
    fullName: name,
  };
}

export async function POST(request) {
  try {
    const limited = rateLimit(request, { max: 10 });
    if (limited.limited) {
      return NextResponse.json(
        { error: `Rate limit exceeded. Try again in ${limited.retryAfter}s.` },
        { status: 429 }
      );
    }

    const { resumeData, companyName, hiringManager, jobDescription, tone, template } =
      await request.json();

    if (!resumeData?.personalInfo?.fullName) {
      return NextResponse.json({ error: 'Resume name is required' }, { status: 400 });
    }

    const cacheKey = `cover:${companyName}:${resumeData.targetRole}:${template}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, coverLetter: cached, cached: true });
    }

    const options = { companyName, hiringManager, jobDescription, tone, template };

    try {
      const prompt = buildCoverLetterPrompt(resumeData, options);
      const text = await callGemini(prompt, { temperature: 0.7, maxTokens: 2048 });
      const letter = parseJsonResponse(text);
      letter.fullName = resumeData.personalInfo.fullName;
      setCache(cacheKey, letter);
      return NextResponse.json({ success: true, coverLetter: letter });
    } catch (aiError) {
      const letter = fallbackCoverLetter(resumeData, options);
      return NextResponse.json({ success: true, coverLetter: letter, fallback: true });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to generate cover letter' },
      { status: 500 }
    );
  }
}
