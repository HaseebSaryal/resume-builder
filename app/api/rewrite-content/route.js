import { NextResponse } from 'next/server';
import { callGemini } from '../../../lib/geminiClient';
import { buildAchievementRewritePrompt } from '../../../lib/prompts';
import { rateLimit } from '../../../lib/rateLimiter';

export async function POST(request) {
  try {
    const limited = rateLimit(request);
    if (limited.limited) {
      return NextResponse.json(
        { error: `Rate limit exceeded. Try again in ${limited.retryAfter}s.` },
        { status: 429 }
      );
    }

    const { text, context = '', tone = 'professional' } = await request.json();
    if (!text?.trim()) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    try {
      const prompt = `${buildAchievementRewritePrompt(text, context)}\nTone: ${tone}, confident, and ATS-friendly.`;
      const improved = await callGemini(prompt, { temperature: 0.5, maxTokens: 512 });
      return NextResponse.json({
        success: true,
        text: improved.replace(/^["']|["']$/g, '').trim(),
      });
    } catch (aiError) {
      const improved = text
        .replace(/^(worked on|helped with|was responsible for|did)/i, 'Led')
        .replace(/\.$/, '');
      return NextResponse.json({
        success: true,
        text: improved.charAt(0).toUpperCase() + improved.slice(1) + '.',
        fallback: true,
      });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to rewrite content' },
      { status: 500 }
    );
  }
}
