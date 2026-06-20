'use client';

import { Undo2, Redo2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { useToast } from '../Providers/ToastProvider';

export default function UndoRedoControls() {
  const undo = useResumeStore((s) => s.undo);
  const redo = useResumeStore((s) => s.redo);
  const canUndo = useResumeStore((s) => s.canUndo);
  const canRedo = useResumeStore((s) => s.canRedo);
  const { showToast } = useToast();

  return (
    <div className="flex items-center gap-0.5">
      <button
        onClick={() => {
          if (undo()) showToast('Undone');
        }}
        disabled={!canUndo()}
        title="Undo (Ctrl+Z)"
        className="p-1.5 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-30 transition-colors"
      >
        <Undo2 className="w-4 h-4" />
      </button>
      <button
        onClick={() => {
          if (redo()) showToast('Redone');
        }}
        disabled={!canRedo()}
        title="Redo (Ctrl+Shift+Z)"
        className="p-1.5 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-30 transition-colors"
      >
        <Redo2 className="w-4 h-4" />
      </button>
    </div>
  );
}
