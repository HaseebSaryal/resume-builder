'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bot, PenLine, Sparkles, GripVertical, Layers, Wand2 } from 'lucide-react';
import Navbar from '../Shared/Navbar';

export default function ModeSelectorPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Choose Your Building Mode
          </h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            AI-powered speed or full manual control — same templates, same preview
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl bg-white dark:bg-zinc-900 border-2 border-[#6965db]/30 p-8 hover:shadow-xl hover:border-[#6965db] transition-all"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#6965db]/10 flex items-center justify-center mb-6">
              <Bot className="w-8 h-8 text-[#6965db]" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              Let AI Do The Work
              <Sparkles className="w-5 h-5 text-[#6965db]" />
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Fill a simple form and Gemini AI writes professional content for you
            </p>
            <ul className="mt-6 space-y-3">
              {['AI-powered bullet points', 'Smart professional summary', 'ATS optimized content'].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <Wand2 className="w-4 h-4 text-[#6965db]" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/builder/ai"
              className="mt-8 block w-full text-center py-3 rounded-xl bg-[#6965db] text-white font-medium hover:bg-[#5854c7] transition-colors"
            >
              Start with AI
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-700 p-8 hover:shadow-xl hover:border-zinc-400 dark:hover:border-zinc-500 transition-all"
          >
            <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-6">
              <PenLine className="w-8 h-8 text-zinc-700 dark:text-zinc-300" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Full Manual Control
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Drag and drop sections, write your own content, full control
            </p>
            <ul className="mt-6 space-y-3">
              {['13 resume sections', 'Drag to reorder', 'Custom sections'].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <GripVertical className="w-4 h-4 text-zinc-500" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/builder/manual"
              className="mt-8 block w-full text-center py-3 rounded-xl border-2 border-zinc-300 dark:border-zinc-600 text-zinc-800 dark:text-zinc-200 font-medium hover:border-[#6965db] hover:text-[#6965db] transition-colors"
            >
              Build Manually
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
