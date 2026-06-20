'use client';

import { useState } from 'react';
import { Download, Share2, Loader2, Check, Printer } from 'lucide-react';
import { motion } from 'framer-motion';
import TemplateSelector from './TemplateSelector';
import ColorPicker from './ColorPicker';
import FontSelector from './FontSelector';
import ZoomControls from './ZoomControls';
import UndoRedoControls from '../Shared/UndoRedoControls';
import AutoSaveIndicator from '../Shared/AutoSaveIndicator';
import ResumeProgress from '../Shared/ResumeProgress';
import { exportToPDF, getResumeFilename, printResume } from '../../lib/pdfExport';
import { useResumeStore } from '../../store/resumeStore';
import { useToast } from '../Providers/ToastProvider';

export default function ResumeToolbar() {
  const personalInfo = useResumeStore((s) => s.personalInfo);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const { showToast } = useToast();

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await exportToPDF('resume-preview-content', getResumeFilename(personalInfo));
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
      showToast('PDF downloaded successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to export PDF', 'error');
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    try {
      printResume('resume-preview-content');
      showToast('Opening print dialog...');
    } catch (err) {
      showToast(err.message || 'Failed to print', 'error');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link copied to clipboard!');
  };

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-3 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
      <UndoRedoControls />
      <div className="w-px h-6 bg-zinc-300 dark:bg-zinc-600 hidden sm:block" />
      <TemplateSelector />
      <div className="w-px h-6 bg-zinc-300 dark:bg-zinc-600 hidden sm:block" />
      <ColorPicker />
      <FontSelector />
      <ZoomControls />
      <div className="hidden md:flex items-center gap-3 ml-auto">
        <ResumeProgress />
        <AutoSaveIndicator />
      </div>
      <div className="flex items-center gap-2 ml-auto md:ml-0">
        <button
          onClick={handlePrint}
          title="Print resume"
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span className="hidden sm:inline">Print</span>
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span className="hidden sm:inline">Share</span>
        </button>
        <motion.button
          onClick={handleDownload}
          disabled={downloading}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-lg bg-[#6965db] text-white hover:bg-[#5854c7] disabled:opacity-60 transition-colors"
        >
          {downloading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : downloaded ? (
            <Check className="w-4 h-4" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {downloading ? 'Exporting...' : downloaded ? 'Done!' : 'Download PDF'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
