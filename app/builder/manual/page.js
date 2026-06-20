'use client';

import { useEffect } from 'react';
import ManualBuilderLayout from '../../../components/ManualMode/ManualBuilderLayout';
import { useResumeStore } from '../../../store/resumeStore';

export default function ManualBuilderPage() {
  const setMode = useResumeStore((s) => s.setMode);

  useEffect(() => {
    setMode('manual');
  }, [setMode]);

  return <ManualBuilderLayout />;
}
