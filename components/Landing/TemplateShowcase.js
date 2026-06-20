'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const templates = [
  { id: 'modern', name: 'Modern', color: '#6965db', desc: 'Clean two-column layout' },
  { id: 'minimal', name: 'Minimal', color: '#171717', desc: 'Maximum ATS compatibility' },
  { id: 'professional', name: 'Professional', color: '#1e3a5f', desc: 'Corporate formal style' },
  { id: 'creative', name: 'Creative', color: '#0d9488', desc: 'Designer sidebar layout' },
  { id: 'tech', name: 'Tech', color: '#1a1a2e', desc: 'Developer-focused design' },
  { id: 'executive', name: 'Executive', color: '#2d2d2d', desc: 'Senior leadership style' },
];

export default function TemplateShowcase() {
  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-white mb-4">
          6 Professional Templates
        </h2>
        <p className="text-center text-zinc-600 dark:text-zinc-400 mb-12 max-w-2xl mx-auto">
          Choose from modern, minimal, creative, and more — all ATS-friendly
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-40 p-4 relative" style={{ background: `linear-gradient(135deg, ${t.color}15, ${t.color}05)` }}>
                <div className="h-2 rounded mb-3" style={{ backgroundColor: t.color, width: '60%' }} />
                <div className="space-y-2">
                  <div className="h-1.5 bg-zinc-200 dark:bg-zinc-600 rounded w-full" />
                  <div className="h-1.5 bg-zinc-200 dark:bg-zinc-600 rounded w-4/5" />
                  <div className="h-1.5 bg-zinc-200 dark:bg-zinc-600 rounded w-3/5" />
                </div>
                <div className="absolute bottom-3 right-3 text-xs font-medium px-2 py-1 rounded" style={{ backgroundColor: `${t.color}20`, color: t.color }}>
                  {t.name}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-zinc-900 dark:text-white">{t.name}</h3>
                <p className="text-sm text-zinc-500 mt-1">{t.desc}</p>
                <Link
                  href="/builder/ai"
                  className="mt-4 block w-full text-center py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 text-sm font-medium hover:bg-[#6965db] hover:text-white hover:border-[#6965db] transition-colors"
                >
                  Use This Template
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
