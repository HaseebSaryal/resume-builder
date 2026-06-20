import { NextResponse } from 'next/server';
import { callGemini, parseJsonResponse } from '../../../lib/geminiClient';
import { buildBulletsGeneratePrompt } from '../../../lib/prompts';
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

    const { experience, targetRole, count = 4 } = await request.json();
    if (!experience?.title && !experience?.description) {
      return NextResponse.json(
        { error: 'Experience title or description is required' },
        { status: 400 }
      );
    }

    try {
      const prompt = buildBulletsGeneratePrompt(experience, targetRole, count);
      const text = await callGemini(prompt, { temperature: 0.7, maxTokens: 1024 });
      const result = parseJsonResponse(text);
      return NextResponse.json({ success: true, bullets: result.bullets || [] });
    } catch (aiError) {
      const company = experience.company || 'the organization';
      const title = experience.title || 'the role';
      const fallback = [
        `Led key initiatives as ${title}, driving measurable improvements at ${company}.`,
        `Collaborated with cross-functional teams to deliver projects on time and within scope.`,
        `Optimized processes resulting in improved efficiency and team productivity.`,
        `Contributed to strategic goals through proactive problem-solving and execution.`,
      ];
      return NextResponse.json({ success: true, bullets: fallback.slice(0, count), fallback: true });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to generate bullets' },
      { status: 500 }
    );
  }
}
