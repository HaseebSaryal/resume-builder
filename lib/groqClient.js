import Groq from 'groq-sdk';

const DEFAULT_MODEL = 'llama-3.3-70b-versatile';

function getModel() {
  return process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
}

function getGroq() {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured. Add it to .env.local');
  }
  return new Groq({ apiKey });
}

export function getGroqConfig() {
  return {
    configured: Boolean(process.env.GROQ_API_KEY?.trim()),
    model: getModel(),
  };
}

export async function callGroq(prompt, options = {}) {
  const groq = getGroq();

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: getModel(),
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 8192,
      top_p: options.topP ?? 1,                    // 🔥 ADD THIS
      response_format: options.jsonMode ? { type: 'json_object' } : undefined,
      // Don't set seed — keeps it random
    });

    const text = completion.choices[0]?.message?.content;
    if (!text) throw new Error('No response from Groq');
    return text.trim();
  } catch (error) {
    if (error.status === 429) {
      throw new Error('Groq rate limit exceeded. Try again in a few seconds.');
    }
    throw new Error(error.message || 'Groq API error');
  }
}

export function parseJsonResponse(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
  }
  return JSON.parse(cleaned);
}