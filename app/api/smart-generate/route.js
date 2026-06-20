import { NextResponse } from 'next/server';
import { callGroq, parseJsonResponse } from '../../../lib/groqClient';
import { buildSmartPrompt } from '../../../lib/prompts';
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

    const { userPrompt } = await request.json();

    if (!userPrompt || userPrompt.trim().length < 20) {
      return NextResponse.json(
        { error: 'Please provide a detailed description (at least 20 characters)' },
        { status: 400 }
      );
    }

    try {
      // 🔥 Add randomness to force unique responses
      const randomSeed = Math.random().toString(36).slice(2, 8);
      const timestamp = Date.now();
      
      const prompt = buildSmartPrompt(userPrompt) + 
        `\n\n[Generation Context: seed=${randomSeed}, time=${timestamp}. Generate UNIQUE content each time with different word choices, bullet structures, and creative variations while maintaining accuracy.]`;
      
      const text = await callGroq(prompt, { 
        temperature: 1.1,        // 🔥 0.8 → 1.1 (more creative)
        maxTokens: 4096,
        jsonMode: true,
        topP: 0.95,              // 🔥 Add diversity
      });
      
      const resume = parseJsonResponse(text);

      const generateId = () => Math.random().toString(36).slice(2, 11);
      
      if (resume.experiences) {
        resume.experiences = resume.experiences.map(exp => ({
          ...exp,
          id: generateId(),
          description: '',
        }));
      }
      
      if (resume.education) {
        resume.education = resume.education.map(edu => ({
          ...edu,
          id: generateId(),
        }));
      }
      
      if (resume.projects) {
        resume.projects = resume.projects.map(p => ({
          ...p,
          id: generateId(),
        }));
      }

      return NextResponse.json({ success: true, resume });
    } catch (aiError) {
      console.error('Smart generate AI error:', aiError.message);
      return NextResponse.json(
        { 
          error: `AI generation failed: ${aiError.message}`,
          success: false 
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Smart generate error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate resume' },
      { status: 500 }
    );
  }
}