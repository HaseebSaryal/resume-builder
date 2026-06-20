import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildTailorResumePrompt } from '../../../lib/prompts';
import { analyzeATS } from '../../../lib/atsAnalyzer';
import { rateLimit } from '../../../lib/rateLimiter';

export async function POST(request) {
  try {
    const limited = rateLimit(request, { max: 10 });
    if (limited.limited) {
      return NextResponse.json(
        { error: `Rate limit exceeded. Try again in ${limited.retryAfter}s.` },
        { status: 429 }
      );
    }

    const { resumeData, jobDescription } = await request.json();
    if (!jobDescription?.trim()) {
      return NextResponse.json({ error: 'Job description is required' }, { status: 400 });
    }

    const analysis = analyzeATS(resumeData, jobDescription);
    const missingKeywords = analysis.keywordMatch?.missing?.slice(0, 10) || [];

    try {
      const prompt = buildTailorResumePrompt(resumeData, jobDescription, missingKeywords);
      const text = await callGemini(prompt, { temperature: 0.5, maxTokens: 4096 });
      const tailored = parseJsonResponse(text);
      return NextResponse.json({ success: true, tailored });
    } catch (aiError) {
      const skillsToAdd = {
        technical: missingKeywords.slice(0, 5).map((s) => ({ name: s, level: 'Intermediate' })),
        tools: [],
      };
      return NextResponse.json({
        success: true,
        tailored: {
          summary: resumeData.summary,
          skillsToAdd,
          experienceUpdates: [],
        },
        fallback: true,
      });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to tailor resume' },
      { status: 500 }
    );
  }
}
