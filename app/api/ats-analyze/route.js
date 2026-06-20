import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildATSSuggestionsPrompt } from '../../../lib/prompts';
import { analyzeATS } from '../../../lib/atsAnalyzer';
import { rateLimit } from '../../../lib/rateLimiter';

export async function POST(request) {
  try {
    const limited = rateLimit(request, { max: 30 });
    if (limited.limited) {
      return NextResponse.json(
        { error: `Rate limit exceeded. Try again in ${limited.retryAfter}s.` },
        { status: 429 }
      );
    }

    const { resumeData, jobDescription = '', includeAiSuggestions = false } = await request.json();
    if (!resumeData) {
      return NextResponse.json({ error: 'Resume data is required' }, { status: 400 });
    }

    const analysis = analyzeATS(resumeData, jobDescription);

    if (includeAiSuggestions) {
      try {
        const prompt = buildATSSuggestionsPrompt(resumeData, analysis, jobDescription);
        const text = await callGemini(prompt, { temperature: 0.5, maxTokens: 1024 });
        const aiResult = parseJsonResponse(text);
        if (aiResult.suggestions?.length) {
          analysis.suggestions = [
            ...new Set([...analysis.suggestions, ...aiResult.suggestions]),
          ].slice(0, 10);
        }
      } catch {
        // Keep rule-based suggestions only
      }
    }

    return NextResponse.json({ success: true, analysis });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to analyze resume' },
      { status: 500 }
    );
  }
}
