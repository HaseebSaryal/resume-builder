'use client';

import { Sparkles, Loader2 } from 'lucide-react';

export default function AIButton({
  onClick,
  loading = false,
  disabled = false,
  label = 'AI Generate',
  size = 'sm',
  className = '',
}) {
  const sizeClass = size === 'xs' ? 'text-xs gap-1' : 'text-sm gap-1.5';

  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className={`flex items-center ${sizeClass} text-[#6965db] hover:underline disabled:opacity-50 transition-opacity ${className}`}
    >
      {loading ? (
        <Loader2 className={size === 'xs' ? 'w-3 h-3 animate-spin' : 'w-4 h-4 animate-spin'} />
      ) : (
        <Sparkles className={size === 'xs' ? 'w-3 h-3' : 'w-4 h-4'} />
      )}
      {label}
    </button>
  );
}
