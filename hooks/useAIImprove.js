'use client';
import { useState } from 'react';

export function useAIImprove() {
  const [improvingId, setImprovingId] = useState(null);

  const improveBullet = async (bullet, context = {}) => {
    setImprovingId(context.id);
    try {
      const res = await fetch('/api/improve-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bullet,
          title: context.title || '',
          company: context.company || '',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Improve failed');
      return data.improved;
    } finally {
      setImprovingId(null);
    }
  };

  const improveSummary = async (summary, resumeData) => {
    setImprovingId('summary');
    try {
      const res = await fetch('/api/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Improve failed');
      return data.summary;
    } finally {
      setImprovingId(null);
    }
  };

  const improveText = async (text, context = '') => {
    setImprovingId(context);
    try {
      const res = await fetch('/api/rewrite-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, context }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Improve failed');
      return data.improved;
    } finally {
      setImprovingId(null);
    }
  };

  return { improveBullet, improveSummary, improveText, improvingId };
}