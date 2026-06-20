'use client';

import { motion } from 'framer-motion';

const steps = [
  'Personal',
  'Experience',
  'Education',
  'Skills',
  'Projects',
  'Final',
];

export default function ProgressBar({ currentStep }) {
  return (
    <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex justify-between mb-2">
        {steps.map((label, i) => (
          <span
            key={label}
            className={`text-xs hidden sm:block ${
              i + 1 <= currentStep ? 'text-[#6965db] font-medium' : 'text-zinc-400'
            }`}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#6965db] rounded-full"
          animate={{ width: `${(currentStep / 6) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <p className="text-xs text-zinc-500 mt-1 text-center sm:hidden">Step {currentStep} of 6</p>
    </div>
  );
}
