'use client';

import { motion } from 'framer-motion';

const features = [
  { icon: '🤖', title: 'AI Generated Content', desc: 'Gemini AI writes professional bullets and summaries' },
  { icon: '🎨', title: '6 Professional Templates', desc: 'Modern, minimal, creative, tech, and more' },
  { icon: '📄', title: 'PDF Download', desc: 'Export high-quality A4 PDFs instantly' },
  { icon: '✅', title: 'ATS Friendly', desc: 'Optimized formatting for applicant tracking systems' },
  { icon: '🔧', title: 'Drag & Drop Sections', desc: 'Reorder sections with intuitive drag and drop' },
  { icon: '🌙', title: 'Dark Mode', desc: 'Comfortable editing in light or dark theme' },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center text-zinc-900 dark:text-white mb-12"
        >
          Everything You Need
        </motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition-shadow"
            >
              <span className="text-3xl">{f.icon}</span>
              <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
