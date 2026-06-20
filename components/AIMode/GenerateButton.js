'use client';

import { useState, useEffect } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useResumeStore } from '../../store/resumeStore';
import { GeneratingOverlay } from '../Shared/LoadingSkeleton';
import { useToast } from '../Providers/ToastProvider';

const STATUS_MESSAGES = [
  'Analyzing your experience...',
  'Writing professional bullets...',
  'Crafting your summary...',
  'Optimizing for ATS...',
  'Formatting your resume...',
];

export default function GenerateButton({ onGenerated }) {
  const {
    personalInfo, targetRole, isGenerating, setIsGenerating,
    setGenerationStatus, generationStatus, getResumeData, applyGeneratedResume,
  } = useResumeStore();
  const [generated, setGenerated] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!isGenerating) return;
    let i = 0;
    const interval = setInterval(() => {
      setGenerationStatus(STATUS_MESSAGES[i % STATUS_MESSAGES.length]);
      i++;
    }, 1600);
    return () => clearInterval(interval);
  }, [isGenerating, setGenerationStatus]);

  const validate = () => {
    if (!personalInfo.fullName?.trim()) {
      showToast('Full name is required', 'error');
      return false;
    }
    if (!personalInfo.email?.trim()) {
      showToast('Email is required', 'error');
      return false;
    }
    if (!personalInfo.title?.trim()) {
      showToast('Professional title is required', 'error');
      return false;
    }
    if (!targetRole?.trim()) {
      showToast('Target job role is required', 'error');
      return false;
    }
    return true;
  };

  const handleGenerate = async () => {
    if (!validate()) return;

    setIsGenerating(true);
    setGenerationStatus(STATUS_MESSAGES[0]);

    try {
      const formData = getResumeData();
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Generation failed');

      applyGeneratedResume(data.resume);
      setGenerated(true);
      onGenerated?.();
      if (data.fallback) {
        showToast(data.message || 'AI unavailable — using your data as-is', 'error');
      } else {
        showToast('Resume generated with AI!');
      }
    } catch (err) {
      showToast(err.message || 'Failed to generate resume', 'error');
    } finally {
      setIsGenerating(false);
      setGenerationStatus('');
    }
  };

  return (
    <>
      {isGenerating && <GeneratingOverlay status={generationStatus} />}
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        {generated ? (
          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[#6965db] text-[#6965db] font-medium hover:bg-[#6965db]/5"
            >
              <RefreshCw className="w-5 h-5" />
              Regenerate
            </motion.button>
          </div>
        ) : (
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#6965db] text-white font-semibold text-lg hover:bg-[#5854c7] disabled:opacity-60 shadow-lg shadow-purple-500/25"
          >
            <Sparkles className="w-5 h-5" />
            Generate My Resume
          </motion.button>
        )}
      </div>
    </>
  );
}
