'use client';

import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Info } from 'lucide-react';

export default function Toast({ message, type = 'success' }) {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center gap-3 rounded-lg bg-white dark:bg-zinc-800 px-4 py-3 shadow-lg border border-zinc-200 dark:border-zinc-700 min-w-[240px]"
    >
      {icons[type]}
      <span className="text-sm text-zinc-800 dark:text-zinc-100">{message}</span>
    </motion.div>
  );
}
