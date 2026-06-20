import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildGeneratePrompt } from '../../../lib/prompts';
import { rateLimit } from '../../../lib/rateLimiter';

function fallbackResume(formData) {
  return {
    summary:
      formData.summary ||
      `Experienced ${formData.targetRole || 'professional'} with a proven track record of delivering results.`,
    experiences: (formData.experiences || []).map((exp) => ({
      ...exp,
      bullets: exp.bullets?.length
        ? exp.bullets
        : exp.description
          ? [exp.description]
          : [`Contributed to key initiatives at ${exp.company || 'the organization'}.`],
    })),
    education: formData.education || [],
    skills: formData.skills || { technical: [], soft: [], tools: [] },
    projects: (formData.projects || []).map((p) => ({
      ...p,
      description: p.description || `Built ${p.name} using modern technologies.`,
    })),
    certifications: formData.certifications || [],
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

    const formData = await request.json();

    if (!formData.personalInfo?.fullName || !formData.personalInfo?.email) {
      return NextResponse.json(
        { error: 'Full name and email are required' },
        { status: 400 }
      );
    }

    if (!formData.targetRole) {
      return NextResponse.json(
        { error: 'Target job role is required' },
        { status: 400 }
      );
    }

    try {
      const prompt = buildGeneratePrompt(formData);
      const text = await callGemini(prompt, { temperature: 0.7 });
      const resume = parseJsonResponse(text);
      return NextResponse.json({ success: true, resume });
    } catch (aiError) {
      console.error('Gemini error, using fallback:', aiError.message);

      const resume = fallbackResume(formData);
      return NextResponse.json({
        success: true,
        resume,
        fallback: true,
        aiError: aiError.message,
        message: `AI unavailable (${aiError.message}). Using your data without AI rewrite.`,
      });
    }
  } catch (error) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate resume' },
      { status: 500 }
    );
  }
}
