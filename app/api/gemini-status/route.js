import { NextResponse } from 'next/server';
import { callGemini, getGeminiConfig } from '../../../lib/geminiClient';

export async function GET() {
  const config = getGeminiConfig();

  if (!config.configured) {
    return NextResponse.json({
      ok: false,
      configured: false,
      model: config.model,
      message: 'GEMINI_API_KEY is missing. Add it to .env.local and restart npm run dev.',
    });
  }

  try {
    await callGemini('Reply with exactly: OK', { temperature: 0, maxTokens: 16 });
    return NextResponse.json({
      ok: true,
      configured: true,
      model: config.model,
      message: 'Gemini API is connected and working.',
    });
  } catch (error) {
    return NextResponse.json({
      ok: false,
      configured: true,
      model: config.model,
      message: error.message,
    });
  }
}
