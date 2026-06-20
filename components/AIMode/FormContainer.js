'use client';
import { useState } from 'react';
import SmartPromptCard from './SmartPromptCard';
import ResumeUploader from './ResumeUploader';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, ListChecks } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import ProgressBar from './ProgressBar';
import Step1Personal from './Step1Personal';
import Step2Experience from './Step2Experience';
import Step3Education from './Step3Education';
import Step4Skills from './Step4Skills';
import Step5Projects from './Step5Projects';
import Step6Extras from './Step6Extras';
import GenerateButton from './GenerateButton';

const STEPS = [
  Step1Personal,
  Step2Experience,
  Step3Education,
  Step4Skills,
  Step5Projects,
  Step6Extras,
];

export default function FormContainer() {
  const { activeStep, setActiveStep } = useResumeStore();
  const StepComponent = STEPS[activeStep - 1];
  const [inputMode, setInputMode] = useState('smart');

  const canGoNext = activeStep < 6;
  const canGoPrev = activeStep > 1;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white dark:bg-zinc-900">
      {/* Mode Toggle Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setInputMode('smart')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition ${
            inputMode === 'smart'
              ? 'border-b-2 border-[#6965db] text-[#6965db] bg-purple-50 dark:bg-purple-900/10'
              : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Smart Prompt
        </button>
        <button
          onClick={() => setInputMode('manual')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition ${
            inputMode === 'manual'
              ? 'border-b-2 border-[#6965db] text-[#6965db] bg-purple-50 dark:bg-purple-900/10'
              : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
          }`}
        >
          <ListChecks className="w-4 h-4" />
          Step-by-Step
        </button>
      </div>

      {/* Smart Prompt Mode */}
      {inputMode === 'smart' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* 📄 Resume Upload */}
          <ResumeUploader onSuccess={() => setInputMode('manual')} />

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 my-4">
            <div className="h-px flex-1 bg-zinc-300 dark:bg-zinc-700" />
            <span className="font-semibold">OR DESCRIBE YOURSELF</span>
            <div className="h-px flex-1 bg-zinc-300 dark:bg-zinc-700" />
          </div>

          {/* ✨ Smart Prompt */}
          <SmartPromptCard onSuccess={() => setInputMode('manual')} />

          {/* Pro Tip */}
          <div className="rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              💡 <strong>Pro Tip:</strong> Upload existing resume <strong>OR</strong> describe yourself. AI will generate everything. Then click any text in preview to edit, or use ✨ button for AI improvement!
            </p>
          </div>
        </div>
      )}

      {/* Manual Step-by-Step Mode */}
      {inputMode === 'manual' && (
        <>
          <ProgressBar currentStep={activeStep} />
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <StepComponent />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 dark:border-zinc-800">
            <button
              onClick={() => setActiveStep(activeStep - 1)}
              disabled={!canGoPrev}
              className="flex items-center gap-1 px-4 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 disabled:opacity-40 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            {canGoNext ? (
              <button
                onClick={() => setActiveStep(activeStep + 1)}
                className="flex items-center gap-1 px-4 py-2 text-sm rounded-lg bg-[#6965db] text-white hover:bg-[#5854c7]"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : null}
          </div>
          {activeStep === 6 && <GenerateButton />}
        </>
      )}
    </div>
  );
}