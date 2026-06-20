'use client';

import { motion } from 'framer-motion';

export default function LoadingSkeleton({ lines = 4 }) {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: lines }).map((_, i) => (
        <motion.div
          key={i}
          className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
          style={{ width: `${100 - i * 15}%` }}
        />
      ))}
    </div>
  );
}

export function GeneratingOverlay({ status }) {
  const messages = [
    'Analyzing your experience...',
    'Writing professional bullets...',
    'Crafting your summary...',
    'Optimizing for ATS...',
    'Formatting your resume...',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-zinc-900 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
      >
        <h3 className="text-xl font-semibold text-center mb-6 text-zinc-900 dark:text-white">
          Generating Your Resume
        </h3>
        <div className="h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-[#6965db] rounded-full"
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 8, ease: 'easeInOut' }}
          />
        </div>
        <motion.p
          key={status}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-zinc-600 dark:text-zinc-400 text-sm"
        >
          {status || messages[0]}
        </motion.p>
        <div className="mt-6">
          <LoadingSkeleton lines={5} />
        </div>
      </motion.div>
    </div>
  );
}
