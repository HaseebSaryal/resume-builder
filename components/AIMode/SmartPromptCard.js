'use client';

import { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';

const EXAMPLE_PROMPTS = [
  {
    icon: '💻',
    label: 'Developer',
    text: "I'm Haseeb Saryal, a Frontend Developer with 2 years of experience in React, Next.js, and TypeScript. I studied BS Computer Science from FAST University Karachi. I've built e-commerce sites and dashboards. Email: haseeb@gmail.com, Karachi Pakistan.",
  },
  {
    icon: '📊',
    label: 'Marketer',
    text: "I'm Sara Khan, a Digital Marketing Manager with 5 years experience in SEO, Google Ads, and social media campaigns. MBA from IBA Karachi. Led campaigns generating 200% ROI. Email: sara@gmail.com",
  },
  {
    icon: '🎓',
    label: 'Fresh Graduate',
    text: "I'm Ali Ahmed, a fresh BSCS graduate from NUST Islamabad. Skilled in Python, Java, and web development. Built a chat app and an e-commerce project during studies. Looking for Junior Software Engineer roles.",
  },
];

export default function SmartPromptCard({ onSuccess }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generated, setGenerated] = useState(false);
  const applySmartResume = useResumeStore((s) => s.applySmartResume);

  const handleGenerate = async () => {
    if (prompt.trim().length < 20) {
      setError('Please describe yourself in at least 20 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/smart-generate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
        body: JSON.stringify({ userPrompt: prompt }),
        cache: 'no-store',
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Generation failed');
      }

      applySmartResume(data.resume);
      setGenerated(true);

      // 🔥 Don't clear prompt — user can regenerate
      // 🔥 Don't switch tabs automatically
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setPrompt('');
    setGenerated(false);
    setError('');
  };

  return (
    <div className="mb-6 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-6 backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-2xl">✨</span>
        <h2 className="text-xl font-bold text-white">
          Quick Mode — Just Describe Yourself
        </h2>
      </div>

      <p className="mb-4 text-sm text-gray-300">
        Tell us about yourself in plain English. AI will generate your complete resume automatically.
      </p>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: I'm Haseeb, a Frontend Developer with 2 years of React experience. I studied BSCS from FAST University. I know JavaScript, TypeScript, Next.js. Built e-commerce sites. Email: haseeb@gmail.com, based in Karachi..."
        rows={6}
        disabled={loading}
        className="w-full rounded-lg border border-gray-600 bg-gray-900/50 p-4 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none disabled:opacity-50"
      />

      {error && (
        <p className="mt-2 text-sm text-red-400">⚠️ {error}</p>
      )}

      {generated && !error && (
        <p className="mt-2 text-sm text-green-400">
          ✅ Resume generated! Click 🔄 to try again with different variation, or edit directly in preview.
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-gray-400">Try:</span>
        {EXAMPLE_PROMPTS.map((ex) => (
          <button
            key={ex.label}
            onClick={() => {
              setPrompt(ex.text);
              setGenerated(false);
            }}
            disabled={loading}
            className="rounded-full border border-gray-600 px-3 py-1 text-xs text-gray-300 transition hover:border-purple-500 hover:text-white disabled:opacity-50"
          >
            {ex.icon} {ex.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleGenerate}
          disabled={loading || prompt.trim().length < 20}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white transition hover:from-purple-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating your resume...
            </>
          ) : generated ? (
            <>🔄 Regenerate</>
          ) : (
            <>🚀 Generate Full Resume</>
          )}
        </button>

        {generated && (
          <button
            onClick={handleClear}
            disabled={loading}
            className="px-4 py-3 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg disabled:opacity-50"
            title="Clear and start new"
          >
            🗑️
          </button>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
        <div className="h-px flex-1 bg-gray-700" />
        <span>OR fill manually below</span>
        <div className="h-px flex-1 bg-gray-700" />
      </div>
    </div>
  );
}