'use client';

import { useState } from 'react';
import { useResumeStore } from '../../../store/resumeStore';
import { useToast } from '../../Providers/ToastProvider';
import AIButton from '../../AI/AIButton';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

export default function SummaryEditor() {
  const { summary, setSummary, getResumeData } = useResumeStore();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleAIWrite = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getResumeData()),
      });
      const data = await res.json();
      if (data.summary) {
        setSummary(data.summary);
        showToast(data.cached ? 'Summary loaded from cache!' : 'Summary generated!');
      } else {
        showToast(data.error || 'Failed to generate summary', 'error');
      }
    } catch {
      showToast('Failed to generate summary', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Summary / Objective</h2>
        <AIButton onClick={handleAIWrite} loading={loading} label="Write with AI" />
      </div>
      <textarea
        className={`${inputClass} h-40`}
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        placeholder="Write your professional summary..."
      />
      <p className={`text-xs ${summary.length > 400 ? 'text-red-500' : 'text-zinc-500'}`}>
        {summary.length} / 400 characters (aim for 200-400)
      </p>
    </div>
  );
}
