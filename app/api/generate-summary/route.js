import { NextResponse } from 'next/server';
import { callGroq } from '../../../lib/groqClient';
import { buildSummaryPrompt } from '../../../lib/prompts';
import { rateLimit } from '../../../lib/rateLimiter';
import { getCached, setCache } from '../../../lib/aiCache';

export async function POST(request) {
  try {
    const limited = rateLimit(request);
    if (limited.limited) {
      return NextResponse.json(
        { error: `Rate limit exceeded. Try again in ${limited.retryAfter}s.` },
        { status: 429 }
      );
    }

    const resumeData = await request.json();
    const cacheKey = `summary:${JSON.stringify({ role: resumeData.targetRole, exp: resumeData.experiences?.length })}`;
    const cached = getCached(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, summary: cached, cached: true });
    }

    try {
      const prompt = buildSummaryPrompt(resumeData);
      const summary = await callGroq(prompt, { temperature: 0.6, maxTokens: 512 });
      const cleaned = summary.replace(/^["']|["']$/g, '').trim();
      setCache(cacheKey, cleaned);
      return NextResponse.json({ success: true, summary: cleaned });
    } catch (aiError) {
      const fallback = `Results-driven ${resumeData.targetRole || 'professional'} with proven expertise in delivering impactful solutions. Skilled in cross-functional collaboration and continuous improvement.`;
      return NextResponse.json({ success: true, summary: fallback, fallback: true });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to generate summary' },
      { status: 500 }
    );
  }
}
