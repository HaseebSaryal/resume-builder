'use client';

import { useEffect, useRef } from 'react';
import { useResumeStore } from '../store/resumeStore';
import { useToast } from '../components/Providers/ToastProvider';

export function useHistoryTracker(debounceMs = 2000) {
  const pushHistory = useResumeStore((s) => s.pushHistory);
  const setLastSavedAt = useResumeStore((s) => s.setLastSavedAt);
  const timerRef = useRef(null);
  const lastSnapRef = useRef('');

  useEffect(() => {
    const unsubscribe = useResumeStore.subscribe((state, prevState) => {
      const snap = JSON.stringify({
        personalInfo: state.personalInfo,
        summary: state.summary,
        experiences: state.experiences,
        education: state.education,
        skills: state.skills,
        projects: state.projects,
        activeSections: state.activeSections,
        hiddenSections: state.hiddenSections,
      });

      const prevSnap = JSON.stringify({
        personalInfo: prevState.personalInfo,
        summary: prevState.summary,
        experiences: prevState.experiences,
        education: prevState.education,
        skills: prevState.skills,
        projects: prevState.projects,
        activeSections: prevState.activeSections,
        hiddenSections: prevState.hiddenSections,
      });

      if (snap === prevSnap) return;

      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (snap !== lastSnapRef.current) {
          pushHistory();
          lastSnapRef.current = snap;
        }
        setLastSavedAt(new Date().toISOString());
      }, debounceMs);
    });

    return () => {
      clearTimeout(timerRef.current);
      unsubscribe();
    };
  }, [pushHistory, setLastSavedAt, debounceMs]);
}

export function useKeyboardShortcuts() {
  const undo = useResumeStore((s) => s.undo);
  const redo = useResumeStore((s) => s.redo);
  const canUndo = useResumeStore((s) => s.canUndo);
  const canRedo = useResumeStore((s) => s.canRedo);
  const saveVersion = useResumeStore((s) => s.saveVersion);
  const { showToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e) => {
      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;

      if (e.key === 's') {
        e.preventDefault();
        const version = saveVersion();
        showToast(`Saved "${version.name}"`);
      } else if (e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (canUndo()) undo();
      } else if (e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        if (canRedo()) redo();
      } else if (e.key === 'y') {
        e.preventDefault();
        if (canRedo()) redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, canUndo, canRedo, saveVersion, showToast]);
}
