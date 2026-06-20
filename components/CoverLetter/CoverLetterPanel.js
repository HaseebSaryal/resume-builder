'use client';

import { useState } from 'react';
import { FileText, Loader2, Copy } from 'lucide-react';
import { motion } from 'framer-motion';
import { useResumeStore } from '../../store/resumeStore';
import { useToast } from '../Providers/ToastProvider';
import AIButton from '../AI/AIButton';

const TEMPLATES = [
  { id: 'modern', name: 'Modern', desc: 'Clean and professional' },
  { id: 'formal', name: 'Formal', desc: 'Traditional business letter' },
  { id: 'creative', name: 'Creative', desc: 'Engaging and personable' },
];

const TONES = ['professional', 'confident', 'enthusiastic'];

function formatCoverLetter(letter, personalInfo) {
  const parts = [
    letter.greeting,
    '',
    letter.opening,
    '',
    letter.body,
    '',
    letter.closing,
    '',
    letter.signOff,
    personalInfo.fullName || letter.fullName || '',
    personalInfo.email,
    personalInfo.phone,
  ].filter((p) => p !== undefined && p !== null);
  return parts.join('\n');
}

function CoverLetterPreview({ letter, template, personalInfo, accentColor }) {
  const fullText = formatCoverLetter(letter, personalInfo);
  const styles = {
    modern: 'font-inter text-sm leading-relaxed',
    formal: 'font-serif text-sm leading-relaxed',
    creative: 'font-inter text-sm leading-loose',
  };

  if (!letter.opening && !letter.body) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400 text-sm">
        Generate a cover letter to see preview
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-[210mm] mx-auto bg-white text-zinc-800 p-10 shadow-lg rounded-lg ${styles[template] || styles.modern}`}
      style={{ fontFamily: template === 'formal' ? 'Georgia, serif' : 'Inter, sans-serif' }}
    >
      {template === 'creative' && (
        <div className="h-1 w-16 mb-6 rounded" style={{ backgroundColor: accentColor }} />
      )}
      <p className="mb-4">{letter.greeting}</p>
      <p className="mb-4">{letter.opening}</p>
      {letter.body?.split('\n\n').map((para, i) => (
        <p key={i} className="mb-4">{para}</p>
      ))}
      <p className="mb-6">{letter.closing}</p>
      <p>{letter.signOff}</p>
      <p className="font-semibold mt-4">{personalInfo.fullName}</p>
      {(personalInfo.email || personalInfo.phone) && (
        <p className="text-xs text-zinc-500 mt-1">
          {[personalInfo.email, personalInfo.phone].filter(Boolean).join(' · ')}
        </p>
      )}
    </div>
  );
}

export default function CoverLetterPanel() {
  const {
    coverLetter, setCoverLetter, getResumeData, personalInfo,
    jobDescription, accentColor,
  } = useResumeStore();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: getResumeData(),
          companyName: coverLetter.companyName,
          hiringManager: coverLetter.hiringManager,
          jobDescription,
          tone: coverLetter.tone,
          template: coverLetter.template,
        }),
      });
      const data = await res.json();
      if (data.coverLetter) {
        setCoverLetter(data.coverLetter);
        showToast(data.cached ? 'Cover letter loaded from cache!' : 'Cover letter generated!');
      } else {
        showToast(data.error || 'Generation failed', 'error');
      }
    } catch {
      showToast('Failed to generate cover letter', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    const text = formatCoverLetter(coverLetter, personalInfo);
    navigator.clipboard.writeText(text);
    showToast('Cover letter copied!');
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800';

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-700 space-y-3 overflow-y-auto max-h-[45%]">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#6965db]" />
            Cover Letter
          </h3>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              disabled={!coverLetter.opening}
              className="flex items-center gap-1 px-2 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
            <AIButton onClick={handleGenerate} loading={loading} label="Generate" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-zinc-500">Company Name</label>
            <input
              className={inputClass}
              value={coverLetter.companyName}
              onChange={(e) => setCoverLetter({ companyName: e.target.value })}
              placeholder="Acme Corp"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-500">Hiring Manager</label>
            <input
              className={inputClass}
              value={coverLetter.hiringManager}
              onChange={(e) => setCoverLetter({ hiringManager: e.target.value })}
              placeholder="Jane Smith"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <div>
            <label className="text-xs text-zinc-500 block mb-1">Template</label>
            <div className="flex gap-1">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setCoverLetter({ template: t.id })}
                  className={`px-2 py-1 text-xs rounded-lg border transition-colors ${
                    coverLetter.template === t.id
                      ? 'border-[#6965db] bg-[#6965db]/10 text-[#6965db]'
                      : 'border-zinc-200 dark:border-zinc-600'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-zinc-500 block mb-1">Tone</label>
            <select
              className={inputClass}
              value={coverLetter.tone}
              onChange={(e) => setCoverLetter({ tone: e.target.value })}
            >
              {TONES.map((t) => (
                <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        {coverLetter.opening && (
          <div className="space-y-2">
            {['greeting', 'opening', 'body', 'closing'].map((field) => (
              <div key={field}>
                <label className="text-xs text-zinc-500 capitalize">{field}</label>
                <textarea
                  className={`${inputClass} h-16 resize-none`}
                  value={coverLetter[field]}
                  onChange={(e) => setCoverLetter({ [field]: e.target.value })}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4 bg-zinc-100 dark:bg-zinc-900">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <CoverLetterPreview
            letter={coverLetter}
            template={coverLetter.template}
            personalInfo={personalInfo}
            accentColor={accentColor}
          />
        </motion.div>
      </div>
    </div>
  );
}
