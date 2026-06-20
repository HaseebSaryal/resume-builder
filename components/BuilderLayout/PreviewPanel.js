'use client';

import ResumeToolbar from '../Toolbar/ResumeToolbar';
import ResumeRenderer from '../Templates/ResumeRenderer';
import ATSPanel from '../ATS/ATSPanel';
import JobMatcherPanel from '../JobMatch/JobMatcherPanel';
import CoverLetterPanel from '../CoverLetter/CoverLetterPanel';
import VersionHistoryPanel from '../Shared/VersionHistoryPanel';
import SectionOrderBar from '../Toolbar/SectionOrderBar';
import { useResumeStore } from '../../store/resumeStore';
import { useHistoryTracker, useKeyboardShortcuts } from '../../hooks/useHistoryTracker';

export default function PreviewPanel() {
  const previewTab = useResumeStore((s) => s.previewTab);
  const setPreviewTab = useResumeStore((s) => s.setPreviewTab);
  const atsAnalysis = useResumeStore((s) => s.atsAnalysis);
  const jobMatchResult = useResumeStore((s) => s.jobMatchResult);

  useHistoryTracker(2000);
  useKeyboardShortcuts();

  const tabs = [
    { id: 'preview', label: 'Preview' },
    { id: 'match', label: 'Job Match', badge: jobMatchResult?.matchPercentage },
    { id: 'ats', label: 'ATS Score', badge: atsAnalysis?.score },
    { id: 'cover', label: 'Cover Letter' },
    { id: 'versions', label: 'Versions' },
  ];

  return (
    <div className="flex flex-col h-full bg-zinc-100 dark:bg-zinc-900 rounded-lg overflow-hidden">
      <div className="flex items-center overflow-x-auto border-b border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setPreviewTab(tab.id)}
            className={`px-3 sm:px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
              previewTab === tab.id
                ? 'text-[#6965db] border-b-2 border-[#6965db]'
                : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
          >
            {tab.label}
            {tab.badge != null && (
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  tab.badge >= 80
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    : tab.badge >= 60
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {previewTab === 'preview' && (
        <>
          <SectionOrderBar />
          <ResumeToolbar />
        </>
      )}

      {previewTab === 'preview' && (
        <div className="flex-1 overflow-auto p-4 flex justify-center">
          <div className="shadow-2xl rounded-lg overflow-hidden">
            <ResumeRenderer id="resume-preview-content" />
          </div>
        </div>
      )}

      {previewTab === 'match' && (
        <div className="flex-1 overflow-hidden bg-white dark:bg-zinc-900">
          <JobMatcherPanel />
        </div>
      )}

      {previewTab === 'ats' && (
        <div className="flex-1 overflow-hidden bg-white dark:bg-zinc-900">
          <ATSPanel />
        </div>
      )}

      {previewTab === 'cover' && (
        <div className="flex-1 overflow-hidden">
          <CoverLetterPanel />
        </div>
      )}

      {previewTab === 'versions' && (
        <div className="flex-1 overflow-hidden bg-white dark:bg-zinc-900">
          <VersionHistoryPanel />
        </div>
      )}
    </div>
  );
}
