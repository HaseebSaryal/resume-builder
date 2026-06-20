'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../Shared/Navbar';
import PreviewPanel from './PreviewPanel';

export default function BuilderLayout({ children, mode = 'ai', title }) {
  const [mobileTab, setMobileTab] = useState('form');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
      <Navbar />
      <div className="border-b border-zinc-200 dark:border-zinc-800 px-4 py-2 flex items-center gap-4">
        <Link href="/builder" className="flex items-center gap-1 text-sm text-zinc-500 hover:text-[#6965db]">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {title || (mode === 'ai' ? 'AI Resume Builder' : 'Manual Resume Builder')}
        </span>
      </div>

      {/* Mobile tabs */}
      <div className="lg:hidden flex border-b border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setMobileTab('form')}
          className={`flex-1 py-3 text-sm font-medium ${mobileTab === 'form' ? 'border-b-2 border-[#6965db] text-[#6965db]' : 'text-zinc-500'}`}
        >
          Form
        </button>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-3 text-sm font-medium ${mobileTab === 'preview' ? 'border-b-2 border-[#6965db] text-[#6965db]' : 'text-zinc-500'}`}
        >
          Preview
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className={`${mobileTab === 'form' ? 'flex' : 'hidden'} lg:flex flex-col lg:w-[45%] xl:w-[40%] border-r border-zinc-200 dark:border-zinc-800 overflow-hidden`}>
          {children}
        </div>
        <div className={`${mobileTab === 'preview' ? 'flex' : 'hidden'} lg:flex flex-col flex-1 p-4 overflow-hidden min-h-[500px]`}>
          <PreviewPanel />
        </div>
      </div>
    </div>
  );
}
