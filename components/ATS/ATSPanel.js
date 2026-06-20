'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Target, AlertTriangle, CheckCircle, Lightbulb, Loader2, Sparkles,
} from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { analyzeATS, getScoreColor, getScoreLabel } from '../../lib/atsAnalyzer';
import { useToast } from '../Providers/ToastProvider';

export default function ATSPanel() {
  const getResumeData = useResumeStore((s) => s.getResumeData);
  const jobDescription = useResumeStore((s) => s.jobDescription);
  const setJobDescription = useResumeStore((s) => s.setJobDescription);
  const setAtsAnalysis = useResumeStore((s) => s.setAtsAnalysis);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const { showToast } = useToast();

  const runAnalysis = useCallback(
    (includeAi = false) => {
      const resumeData = getResumeData();
      const result = analyzeATS(resumeData, jobDescription);
      setAnalysis(result);
      setAtsAnalysis(result);
      return result;
    },
    [getResumeData, jobDescription, setAtsAnalysis]
  );

  useEffect(() => {
    const timer = setTimeout(() => runAnalysis(), 500);
    return () => clearTimeout(timer);
  }, [runAnalysis]);

  const handleAiSuggestions = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/ats-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: getResumeData(),
          jobDescription,
          includeAiSuggestions: true,
        }),
      });
      const data = await res.json();
      if (data.analysis) {
        setAnalysis(data.analysis);
        setAtsAnalysis(data.analysis);
        showToast('AI suggestions added!');
      }
    } catch {
      showToast('Failed to get AI suggestions', 'error');
    } finally {
      setAiLoading(false);
    }
  };

  if (!analysis) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <Loader2 className="w-6 h-6 animate-spin text-[#6965db]" />
      </div>
    );
  }

  const scoreColor = getScoreColor(analysis.score);
  const scoreLabel = getScoreLabel(analysis.score);

  return (
    <div className="h-full overflow-y-auto p-4 space-y-5">
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center">
          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#e4e4e7" strokeWidth="8" />
            <motion.circle
              cx="60" cy="60" r="52" fill="none"
              stroke={scoreColor} strokeWidth="8" strokeLinecap="round"
              strokeDasharray={`${(analysis.score / 100) * 327} 327`}
              initial={{ strokeDasharray: '0 327' }}
              animate={{ strokeDasharray: `${(analysis.score / 100) * 327} 327` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold" style={{ color: scoreColor }}>
              {analysis.score}
            </span>
            <span className="text-xs text-zinc-500">{scoreLabel}</span>
          </div>
        </div>
        <h3 className="text-lg font-semibold mt-2 text-zinc-900 dark:text-white">
          ATS Compatibility Score
        </h3>
        <p className="text-xs text-zinc-500 mt-1">Real-time analysis of your resume</p>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Score Breakdown</h4>
        {Object.entries(analysis.breakdown).map(([key, value]) => (
          <div key={key} className="flex items-center gap-2">
            <span className="text-xs text-zinc-500 w-24 capitalize">{key}</span>
            <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#6965db]"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(value, 15) / 15 * 100}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <span className="text-xs font-medium w-6 text-right">{value}</span>
          </div>
        ))}
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 mb-2">
          <Target className="w-4 h-4" />
          Job Description (optional)
        </label>
        <textarea
          className="w-full h-28 px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 resize-none"
          placeholder="Paste a job description to check keyword match..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          onBlur={() => runAnalysis()}
        />
        {analysis.keywordMatch && (
          <div className="mt-2 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
            <p className="text-sm font-medium">
              Keyword Match: {analysis.keywordMatch.matchPercentage}%
            </p>
            {analysis.keywordMatch.missing.length > 0 && (
              <div className="mt-2">
                <p className="text-xs text-zinc-500 mb-1">Missing keywords:</p>
                <div className="flex flex-wrap gap-1">
                  {analysis.keywordMatch.missing.map((kw) => (
                    <span
                      key={kw}
                      className="text-xs px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {analysis.keywordMatch.matched.length > 0 && (
              <div className="mt-2">
                <p className="text-xs text-zinc-500 mb-1">Matched keywords:</p>
                <div className="flex flex-wrap gap-1">
                  {analysis.keywordMatch.matched.slice(0, 10).map((kw) => (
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
          </div>
        )}
      </div>

      {analysis.issues.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Issues
          </h4>
          <ul className="space-y-1">
            {analysis.issues.map((issue, i) => (
              <li key={i} className="text-xs text-red-600 dark:text-red-400 flex items-start gap-1.5">
                <span className="mt-0.5">•</span> {issue}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 mb-2">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          Suggestions
        </h4>
        <ul className="space-y-1.5">
          {analysis.suggestions.map((s, i) => (
            <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
              {s}
            </li>
          ))}
        </ul>
        <button
          onClick={handleAiSuggestions}
          disabled={aiLoading}
          className="mt-3 flex items-center gap-1.5 text-sm text-[#6965db] hover:underline disabled:opacity-50"
        >
          {aiLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          Get AI-powered suggestions
        </button>
      </div>

      <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-700">
        <h4 className="text-xs font-medium text-zinc-500 mb-2">Format Compatibility</h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(analysis.formatChecks).map(([key, val]) => (
            <div key={key} className="flex items-center gap-1.5 text-xs">
              <CheckCircle
                className={`w-3.5 h-3.5 ${val ? 'text-green-500' : 'text-zinc-300'}`}
              />
              <span className={val ? 'text-zinc-700 dark:text-zinc-300' : 'text-zinc-400'}>
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
