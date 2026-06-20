'use client';

import { useResumeStore } from '../../store/resumeStore';

const fonts = [
  { id: 'inter', label: 'Inter' },
  { id: 'georgia', label: 'Georgia' },
  { id: 'mono', label: 'Mono' },
];

export default function FontSelector() {
  const { fontFamily, setFontFamily } = useResumeStore();

  return (
    <select
      value={fontFamily}
      onChange={(e) => setFontFamily(e.target.value)}
      className="text-xs px-2 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
    >
      {fonts.map((f) => (
        <option key={f.id} value={f.id}>{f.label}</option>
      ))}
    </select>
  );
}
