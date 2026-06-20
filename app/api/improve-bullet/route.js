import { NextResponse } from 'next/server';
import { callGemini } from '../../../lib/geminiClient';
import { buildBulletImprovePrompt } from '../../../lib/prompts';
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

    const { bullet, title, company } = await request.json();

    if (!bullet?.trim()) {
      return NextResponse.json({ error: 'Bullet text is required' }, { status: 400 });
    }

    try {
      const prompt = buildBulletImprovePrompt(bullet, title || '', company || '');
      const improved = await callGemini(prompt, { temperature: 0.5, maxTokens: 256 });
      return NextResponse.json({ success: true, bullet: improved.replace(/^["']|["']$/g, '') });
    } catch (aiError) {
      const improved = bullet
        .replace(/^(worked on|helped with|was responsible for)/i, 'Led')
        .replace(/\.$/, '');
      return NextResponse.json({
        success: true,
        bullet: improved.charAt(0).toUpperCase() + improved.slice(1) + '.',
        fallback: true,
      });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to improve bullet' },
      { status: 500 }
    );
  }
}
