'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, PenLine } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-purple-950/30 dark:via-zinc-950 dark:to-indigo-950/20" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Build Your Perfect Resume with{' '}
              <span className="bg-gradient-to-r from-[#6965db] to-purple-600 bg-clip-text text-transparent">
                AI
              </span>
            </h1>
            <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400 max-w-lg">
              ATS-friendly resumes in minutes. AI-powered or fully manual — your
              choice.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/builder/ai"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6965db] text-white font-medium hover:bg-[#5854c7] transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5" />
                Generate with AI
              </Link>
              <Link
                href="/builder/manual"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-zinc-300 dark:border-zinc-600 text-zinc-800 dark:text-zinc-200 font-medium hover:border-[#6965db] hover:text-[#6965db] transition-all"
              >
                <PenLine className="w-5 h-5" />
                Build Manually
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-full max-w-md">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-white rounded-xl shadow-2xl border border-zinc-200 p-6 dark:shadow-purple-900/20"
              >
                <div className="h-3 bg-[#6965db] rounded-t-lg -mx-6 -mt-6 mb-4" />
                <div className="space-y-3">
                  <div className="h-6 bg-zinc-800 rounded w-3/4" />
                  <div className="h-3 bg-zinc-300 rounded w-1/2" />
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <div className="col-span-1 space-y-2">
                      <div className="h-2 bg-zinc-200 rounded" />
                      <div className="h-2 bg-zinc-200 rounded w-4/5" />
                      <div className="h-2 bg-[#6965db]/30 rounded w-3/5" />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <div className="h-2 bg-zinc-200 rounded" />
                      <div className="h-2 bg-zinc-200 rounded" />
                      <div className="h-2 bg-zinc-200 rounded w-5/6" />
                      <div className="h-2 bg-zinc-200 rounded w-4/6" />
                    </div>
                  </div>
                </div>
              </motion.div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
