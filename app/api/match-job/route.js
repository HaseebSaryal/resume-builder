import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildJobMatchPrompt } from '../../../lib/prompts';
import { analyzeATS } from '../../../lib/atsAnalyzer';
import { rateLimit } from '../../../lib/rateLimiter';
import { getCached, setCache } from '../../../lib/aiCache';

function fallbackMatch(resumeData, jobDescription) {
  const analysis = analyzeATS(resumeData, jobDescription);
  return {
    matchPercentage: analysis.keywordMatch?.matchPercentage || 0,
    matchedKeywords: analysis.keywordMatch?.matched || [],
    missingKeywords: analysis.keywordMatch?.missing || [],
    missingSkills: [],
    strengths: ['Resume has structured sections', 'Contact information present'],
    gaps: analysis.issues,
    tailoringSuggestions: analysis.suggestions,
    recommendedSummary: null,
  };
}

export async function POST(request) {
  try {
    const limited = rateLimit(request);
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
    if (!resumeData) {
      return NextResponse.json({ error: 'Resume data is required' }, { status: 400 });
    }

    const cacheKey = `match:${jobDescription.slice(0, 200)}:${resumeData.summary?.slice(0, 50)}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, match: cached, cached: true });
    }

    try {
      const prompt = buildJobMatchPrompt(resumeData, jobDescription);
      const text = await callGemini(prompt, { temperature: 0.4, maxTokens: 4096 });
      const match = parseJsonResponse(text);
      setCache(cacheKey, match);
      return NextResponse.json({ success: true, match });
    } catch (aiError) {
      const match = fallbackMatch(resumeData, jobDescription);
      return NextResponse.json({ success: true, match, fallback: true });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to match job' },
      { status: 500 }
    );
  }
}
