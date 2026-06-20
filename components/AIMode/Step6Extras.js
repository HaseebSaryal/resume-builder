'use client';

import { useResumeStore } from '../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const LEVELS = ['Fresher', 'Junior', 'Mid-Level', 'Senior', 'Lead'];
const INDUSTRIES = ['Tech', 'Finance', 'Healthcare', 'Marketing', 'Design', 'Other'];

export default function Step6Extras() {
  const {
    summary, setSummary, targetRole, setTargetRole,
    experienceLevel, setExperienceLevel, industry, setIndustry,
    certifications, addCertification, updateCertification, removeCertification,
  } = useResumeStore();

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Final Details</h2>

      <div>
        <label className="text-xs text-zinc-500">Professional Summary (optional — leave empty for AI)</label>
        <textarea className={`${inputClass} h-24`} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="AI will write this if left empty" />
      </div>

      <div>
        <label className="text-xs text-zinc-500">Target Job Role *</label>
        <input className={inputClass} value={targetRole} onChange={(e) => setTargetRole(e.target.value)} placeholder="e.g. Senior Frontend Developer" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-zinc-500">Experience Level</label>
          <select className={inputClass} value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)}>
            {LEVELS.map((l) => <option key={l} value={l.toLowerCase().replace('-', '')}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-zinc-500">Industry</label>
          <select className={inputClass} value={industry} onChange={(e) => setIndustry(e.target.value)}>
            {INDUSTRIES.map((i) => <option key={i} value={i.toLowerCase()}>{i}</option>)}
          </select>
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <label className="text-sm font-medium">Certifications</label>
          <button onClick={addCertification} className="text-xs text-[#6965db]">+ Add</button>
        </div>
        {certifications.map((cert) => (
          <div key={cert.id} className="grid grid-cols-3 gap-2 mb-2">
            <input className={inputClass} placeholder="Name" value={cert.name} onChange={(e) => updateCertification(cert.id, { name: e.target.value })} />
            <input className={inputClass} placeholder="Issuer" value={cert.issuer} onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })} />
            <div className="flex gap-1">
              <input className={inputClass} placeholder="Year" value={cert.issueDate} onChange={(e) => updateCertification(cert.id, { issueDate: e.target.value })} />
              <button onClick={() => removeCertification(cert.id)} className="text-red-500">×</button>
            </div>
          </div>
        ))}
      </div>

      <div>
        <label className="text-xs text-zinc-500">Awards & Achievements (optional)</label>
        <textarea className={`${inputClass} h-16`} placeholder="List your awards..." />
      </div>

      <div>
        <label className="text-xs text-zinc-500">Volunteer Work (optional)</label>
        <textarea className={`${inputClass} h-16`} placeholder="Describe volunteer experience..." />
      </div>
    </div>
  );
}
