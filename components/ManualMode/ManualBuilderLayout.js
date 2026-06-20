'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../Shared/Navbar';
import SectionsSidebar from './SectionsSidebar';
import ActiveSectionsList from './ActiveSectionsList';
import SectionEditorPanel from './SectionEditorPanel';
import PreviewPanel from '../BuilderLayout/PreviewPanel';
import { useResumeStore } from '../../store/resumeStore';

export default function ManualBuilderLayout() {
  const addSection = useResumeStore((s) => s.addSection);
  const [mobileTab, setMobileTab] = useState('editor');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
      <Navbar />
      <div className="border-b border-zinc-200 dark:border-zinc-800 px-4 py-2 flex items-center gap-4">
        <Link href="/builder" className="flex items-center gap-1 text-sm text-zinc-500 hover:text-[#6965db]">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <span className="text-sm font-medium">Manual Resume Builder</span>
      </div>

      <div className="lg:hidden flex border-b border-zinc-200 dark:border-zinc-800">
        {['sections', 'editor', 'preview'].map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`flex-1 py-3 text-sm font-medium capitalize ${
              mobileTab === tab ? 'border-b-2 border-[#6965db] text-[#6965db]' : 'text-zinc-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 flex overflow-hidden">
        <aside className={`${mobileTab === 'sections' ? 'flex' : 'hidden'} lg:flex flex-col w-full lg:w-[280px] border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-y-auto shrink-0`}>
          <SectionsSidebar onAddSection={addSection} />
          <ActiveSectionsList />
        </aside>

        <main className={`${mobileTab === 'editor' ? 'flex' : 'hidden'} lg:flex flex-col flex-1 overflow-y-auto bg-white dark:bg-zinc-900`}>
          <SectionEditorPanel />
        </main>

        <div className={`${mobileTab === 'preview' ? 'flex' : 'hidden'} lg:flex flex-col w-full lg:flex-1 p-4 overflow-hidden min-h-[400px]`}>
          <PreviewPanel />
        </div>
      </div>
    </div>
  );
}
