'use client';

import { Cloud, CloudOff } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';

export default function AutoSaveIndicator() {
  const lastSavedAt = useResumeStore((s) => s.lastSavedAt);

  if (!lastSavedAt) {
    return (
      <span className="flex items-center gap-1 text-xs text-zinc-400">
        <CloudOff className="w-3.5 h-3.5" />
        Not saved yet
      </span>
    );
  }

  const savedDate = new Date(lastSavedAt);
  const timeStr = savedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
      <Cloud className="w-3.5 h-3.5" />
      Saved {timeStr}
    </span>
  );
}
