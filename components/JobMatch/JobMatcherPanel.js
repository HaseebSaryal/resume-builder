'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Target, Loader2, Sparkles, CheckCircle, AlertCircle, Wand2, Plus,
} from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { getScoreColor } from '../../lib/atsAnalyzer';
import { useToast } from '../Providers/ToastProvider';
import AIButton from '../AI/AIButton';

export default function JobMatcherPanel() {
  const getResumeData = useResumeStore((s) => s.getResumeData);
  const jobDescription = useResumeStore((s) => s.jobDescription);
  const setJobDescription = useResumeStore((s) => s.setJobDescription);
  const jobMatchResult = useResumeStore((s) => s.jobMatchResult);
  const setJobMatchResult = useResumeStore((s) => s.setJobMatchResult);
  const applyMissingKeywords = useResumeStore((s) => s.applyMissingKeywords);
  const applyTailoredResume = useResumeStore((s) => s.applyTailoredResume);
  const setSummary = useResumeStore((s) => s.setSummary);

  const [loading, setLoading] = useState(false);
  const [tailoring, setTailoring] = useState(false);
  const { showToast } = useToast();

  const runMatch = useCallback(async () => {
    if (!jobDescription.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/match-job', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: getResumeData(), jobDescription }),
      });
      const data = await res.json();
      if (data.match) {
        setJobMatchResult(data.match);
        showToast(data.cached ? 'Match loaded from cache' : 'Job match analysis complete!');
      } else {
        showToast(data.error || 'Analysis failed', 'error');
      }
    } catch {
      showToast('Failed to analyze match', 'error');
    } finally {
      setLoading(false);
    }
  }, [jobDescription, getResumeData, setJobMatchResult, showToast]);

  const handleTailor = async () => {
    setTailoring(true);
    try {
      const res = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: getResumeData(), jobDescription }),
      });
      const data = await res.json();
      if (data.tailored) {
        applyTailoredResume(data.tailored);
        showToast('Resume tailored to job description!');
        runMatch();
      }
    } catch {
      showToast('Failed to tailor resume', 'error');
    } finally {
      setTailoring(false);
    }
  };

  const match = jobMatchResult;
  const scoreColor = match ? getScoreColor(match.matchPercentage) : '#6965db';

  return (
    <div className="h-full overflow-y-auto p-4 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-[#6965db]" />
          Job Description Matcher
        </h3>
        <p className="text-xs text-zinc-500 mt-1">
          Paste a job posting to see how well your resume matches and get tailoring suggestions.
        </p>
      </div>

      <textarea
        className="w-full h-36 px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 resize-none"
        placeholder="Paste the full job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={runMatch}
          disabled={loading || !jobDescription.trim()}
          className="flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg bg-[#6965db] text-white hover:bg-[#5854c7] disabled:opacity-50 transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Target className="w-4 h-4" />}
          Analyze Match
        </button>
        {match && (
          <button
            onClick={handleTailor}
            disabled={tailoring}
            className="flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg border border-[#6965db] text-[#6965db] hover:bg-[#6965db]/10 disabled:opacity-50 transition-colors"
          >
            {tailoring ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            Tailor Resume
          </button>
        )}
      </div>

      {match && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="text-center p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <p className="text-4xl font-bold" style={{ color: scoreColor }}>
              {match.matchPercentage}%
            </p>
            <p className="text-sm text-zinc-500 mt-1">Job Match Score</p>
          </div>

          {match.strengths?.length > 0 && (
            <div>
              <h4 className="text-sm font-medium flex items-center gap-1.5 mb-2">
                <CheckCircle className="w-4 h-4 text-green-500" /> Strengths
              </h4>
              <ul className="space-y-1">
                {match.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400">• {s}</li>
                ))}
              </ul>
            </div>
          )}

          {match.gaps?.length > 0 && (
            <div>
              <h4 className="text-sm font-medium flex items-center gap-1.5 mb-2">
                <AlertCircle className="w-4 h-4 text-amber-500" /> Gaps
              </h4>
              <ul className="space-y-1">
                {match.gaps.map((g, i) => (
                  <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400">• {g}</li>
                ))}
              </ul>
            </div>
          )}

          {match.missingKeywords?.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium">Missing Keywords</h4>
                <button
                  onClick={() => {
                    applyMissingKeywords(match.missingKeywords.slice(0, 8));
                    showToast('Keywords added to skills!');
                  }}
                  className="flex items-center gap-1 text-xs text-[#6965db] hover:underline"
                >
                  <Plus className="w-3 h-3" /> Add all to skills
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {match.missingKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => {
                      applyMissingKeywords([kw]);
                      showToast(`Added "${kw}" to skills`);
                    }}
                    className="text-xs px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-200 transition-colors"
                  >
                    + {kw}
                  </button>
                ))}
              </div>
            </div>
          )}

          {match.matchedKeywords?.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2">Matched Keywords</h4>
              <div className="flex flex-wrap gap-1">
                {match.matchedKeywords.slice(0, 15).map((kw) => (
                  <span
                    key={kw}
                    className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {match.tailoringSuggestions?.length > 0 && (
            <div>
              <h4 className="text-sm font-medium flex items-center gap-1.5 mb-2">
                <Sparkles className="w-4 h-4 text-[#6965db]" /> Tailoring Suggestions
              </h4>
              <ul className="space-y-1.5">
                {match.tailoringSuggestions.map((s, i) => (
                  <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400 flex gap-1.5">
                    <span className="text-[#6965db]">→</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {match.recommendedSummary && (
            <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <h4 className="text-sm font-medium mb-2">Recommended Summary</h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">{match.recommendedSummary}</p>
              <AIButton
                size="xs"
                label="Apply Summary"
                onClick={() => {
                  setSummary(match.recommendedSummary);
                  showToast('Summary updated!');
                }}
              />
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
