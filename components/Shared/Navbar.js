'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Moon, Sun, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <FileText className="w-6 h-6 text-[#6965db]" />
          <span className="bg-gradient-to-r from-[#6965db] to-purple-600 bg-clip-text text-transparent">
            AI Resume Builder
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/builder"
            className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-[#6965db] transition-colors hidden sm:block"
          >
            Builder
          </Link>
          <Link
            href="/builder/ai"
            className="text-sm px-4 py-2 rounded-lg bg-[#6965db] text-white hover:bg-[#5854c7] transition-colors hidden sm:block"
          >
            Get Started
          </Link>
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
