'use client';

import { useEffect, useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';

export default function ResumeProgress() {
  const [mounted, setMounted] = useState(false);
  const getCompletionPercentage = useResumeStore((s) => s.getCompletionPercentage);

  useEffect(() => {
    setMounted(true);
  }, []);

  const pct = mounted ? getCompletionPercentage() : 0;

  return (
    <div className="flex items-center gap-2 min-w-[100px]">
      <div className="flex-1 h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-[#6965db] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-zinc-500 whitespace-nowrap" suppressHydrationWarning>
        {pct}%
      </span>
    </div>
  );
}