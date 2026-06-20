'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, LayoutGrid } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { TEMPLATES, TEMPLATE_PRESET_COLORS, TEMPLATE_CATEGORIES } from '../../lib/templateConfig';

export default function TemplateSelector() {
  const { activeTemplate, setActiveTemplate, setAccentColor } = useResumeStore();
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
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

  const filteredTemplates = activeCategory === 'all' 
    ? TEMPLATES 
    : TEMPLATES.filter((t) => t.category === activeCategory);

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
        <div className="absolute top-full left-0 mt-1 z-50 w-80 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-600 rounded-lg shadow-xl overflow-hidden">
          {/* Category Filter */}
          <div className="flex gap-1 p-2 border-b border-zinc-200 dark:border-zinc-700 overflow-x-auto">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1 text-xs rounded-full whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#6965db] text-white'
                  : 'bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              All ({TEMPLATES.length})
            </button>
            {Object.entries(TEMPLATE_CATEGORIES).map(([key, label]) => {
              const count = TEMPLATES.filter(t => t.category === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`px-3 py-1 text-xs rounded-full whitespace-nowrap ${
                    activeCategory === key
                      ? 'bg-[#6965db] text-white'
                      : 'bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          {/* Templates Grid */}
          <div className="max-h-96 overflow-y-auto py-1">
            {filteredTemplates.map((t) => (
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
        </div>
      )}
    </div>
  );
}