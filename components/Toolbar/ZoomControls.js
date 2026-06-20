'use client';

import { useResumeStore } from '../../store/resumeStore';
import { ZoomIn, ZoomOut } from 'lucide-react';

const levels = [50, 75, 100, 125];

export default function ZoomControls() {
  const { zoom, setZoom } = useResumeStore();

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => {
          const idx = levels.indexOf(zoom);
          if (idx > 0) setZoom(levels[idx - 1]);
        }}
        className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-700"
      >
        <ZoomOut className="w-4 h-4" />
      </button>
      <select
        value={zoom}
        onChange={(e) => setZoom(Number(e.target.value))}
        className="text-xs px-2 py-1 rounded border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800"
      >
        {levels.map((l) => (
          <option key={l} value={l}>{l}%</option>
        ))}
      </select>
      <button
        onClick={() => {
          const idx = levels.indexOf(zoom);
          if (idx < levels.length - 1) setZoom(levels[idx + 1]);
        }}
        className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-700"
      >
        <ZoomIn className="w-4 h-4" />
      </button>
    </div>
  );
}
