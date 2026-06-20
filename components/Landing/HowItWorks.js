'use client';

import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Fill Your Info', desc: 'Complete the form or drag sections to build your resume structure' },
  { num: '02', title: 'AI Writes Professionally', desc: 'Gemini AI crafts ATS-optimized bullets, summaries, and descriptions' },
  { num: '03', title: 'Download Perfect PDF', desc: 'Choose a template, customize colors, and export your resume' },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-white mb-16">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#6965db]/10 text-[#6965db] font-bold text-xl mb-4">
                {step.num}
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">{step.title}</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
