'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { TEMPLATES, TEMPLATE_PRESET_COLORS } from '../../lib/templateConfig';

export default function TemplateSelector() {
  const { activeTemplate, setActiveTemplate, setAccentColor } = useResumeStore();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = TEMPLATES.find((t) => t.id === activeTemplate) || TEMPLATES[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = (template) => {
    setActiveTemplate(template.id);
    setAccentColor(TEMPLATE_PRESET_COLORS[template.id] || template.color);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
      >
        <span
          className="w-5 h-6 rounded border border-zinc-200"
          style={{
            background: `linear-gradient(180deg, ${current.color}50 0%, white 70%)`,
          }}
        />
        <span className="hidden sm:inline">{current.name}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 w-56 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-600 rounded-lg shadow-xl py-1">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => handleSelect(t)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors ${
                activeTemplate === t.id ? 'bg-[#6965db]/5' : ''
              }`}
            >
              <span
                className="w-6 h-8 rounded border border-zinc-200 shrink-0"
                style={{
                  background: `linear-gradient(180deg, ${t.color}50 0%, white 70%)`,
                }}
              />
              <div className="flex-1 text-left">
                <p className="font-medium text-zinc-800 dark:text-zinc-200">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.description}</p>
              </div>
              {activeTemplate === t.id && (
                <Check className="w-4 h-4 text-[#6965db] shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
