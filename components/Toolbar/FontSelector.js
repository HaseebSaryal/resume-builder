'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Type } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { FONTS } from '../../lib/templateConfig';

export default function FontSelector() {
  const { fontFamily, setFontFamily } = useResumeStore();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = FONTS.find((f) => f.id === fontFamily) || FONTS[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Group fonts by category
  const grouped = FONTS.reduce((acc, font) => {
    if (!acc[font.category]) acc[font.category] = [];
    acc[font.category].push(font);
    return acc;
  }, {});

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 min-w-[100px]"
      >
        <Type className="w-3.5 h-3.5" />
        <span className="flex-1 text-left" style={{ fontFamily: current.stack }}>
          {current.name}
        </span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-1 z-50 w-64 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-600 rounded-lg shadow-xl py-2 max-h-96 overflow-y-auto">
          {Object.entries(grouped).map(([category, fonts]) => (
            <div key={category}>
              <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                {category}
              </p>
              {fonts.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setFontFamily(f.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700 ${
                    fontFamily === f.id ? 'bg-purple-50 dark:bg-purple-900/20' : ''
                  }`}
                  style={{ fontFamily: f.stack }}
                >
                  <span className="text-zinc-800 dark:text-zinc-200">{f.name}</span>
                  {fontFamily === f.id && <Check className="w-4 h-4 text-[#6965db]" />}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}