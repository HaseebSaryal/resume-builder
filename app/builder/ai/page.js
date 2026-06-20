'use client';

import { useEffect } from 'react';
import BuilderLayout from '../../../components/BuilderLayout/BuilderLayout';
import FormContainer from '../../../components/AIMode/FormContainer';
import { useResumeStore } from '../../../store/resumeStore';

export default function AIBuilderPage() {
  const setMode = useResumeStore((s) => s.setMode);

  useEffect(() => {
    setMode('ai');
  }, [setMode]);

  return (
    <BuilderLayout mode="ai" title="AI Resume Builder">
      <FormContainer />
    </BuilderLayout>
  );
}
