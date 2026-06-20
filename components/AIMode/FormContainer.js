'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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

  const canGoNext = activeStep < 6;
  const canGoPrev = activeStep > 1;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white dark:bg-zinc-900">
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
    </div>
  );
}
