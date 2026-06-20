const DEFAULT_MODEL = 'gemini-2.5-flash';

function getModel() {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
}

function getApiUrl() {
  const model = getModel();
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
}

export function getGeminiConfig() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  return {
    configured: Boolean(apiKey),
    model: getModel(),
  };
}

export async function callGemini(prompt, options = {}) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Add it to .env.local and restart the server.');
  }

  const response = await fetch(`${getApiUrl()}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: options.temperature ?? 0.7,
        maxOutputTokens: options.maxTokens ?? 8192,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    let message = `Gemini API error (${response.status})`;

    try {
      const parsed = JSON.parse(errText);
      message = parsed?.error?.message || message;
    } catch {
      message = errText.slice(0, 200) || message;
    }

    if (response.status === 429) {
      throw new Error(
        `Gemini quota exceeded for model "${getModel()}". Try GEMINI_MODEL=gemini-2.5-flash in .env.local or check billing at Google AI Studio.`
      );
    }

    if (response.status === 404) {
      throw new Error(
        `Gemini model "${getModel()}" not found. Set GEMINI_MODEL=gemini-2.5-flash in .env.local`
      );
    }

    throw new Error(message);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('No response from Gemini');
  }

  return text.trim();
}

export function parseJsonResponse(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
  }
  return JSON.parse(cleaned);
}
