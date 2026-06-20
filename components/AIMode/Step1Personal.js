'use client';

import { useResumeStore } from '../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm focus:ring-2 focus:ring-[#6965db]/50 focus:border-[#6965db]';

export default function Step1Personal() {
  const { personalInfo, setPersonalInfo } = useResumeStore();

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPersonalInfo({ photo: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Personal Information</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Full Name *</label>
          <input className={inputClass} value={personalInfo.fullName} onChange={(e) => setPersonalInfo({ fullName: e.target.value })} required />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Professional Title *</label>
          <input className={inputClass} placeholder="e.g. Frontend Developer" value={personalInfo.title} onChange={(e) => setPersonalInfo({ title: e.target.value })} />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Email *</label>
          <input type="email" className={inputClass} value={personalInfo.email} onChange={(e) => setPersonalInfo({ email: e.target.value })} />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Phone</label>
          <input className={inputClass} value={personalInfo.phone} onChange={(e) => setPersonalInfo({ phone: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Location</label>
          <input className={inputClass} placeholder="City, Country" value={personalInfo.location} onChange={(e) => setPersonalInfo({ location: e.target.value })} />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">LinkedIn URL</label>
          <input className={inputClass} value={personalInfo.linkedin} onChange={(e) => setPersonalInfo({ linkedin: e.target.value })} />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">GitHub URL</label>
          <input className={inputClass} value={personalInfo.github} onChange={(e) => setPersonalInfo({ github: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Portfolio / Website</label>
          <input className={inputClass} value={personalInfo.portfolio} onChange={(e) => setPersonalInfo({ portfolio: e.target.value })} />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Profile Photo (optional)</label>
          <input type="file" accept="image/*" onChange={handlePhoto} className="text-sm" />
          {personalInfo.photo && (
            <img src={personalInfo.photo} alt="" className="w-16 h-16 rounded-full object-cover mt-2" />
          )}
        </div>
      </div>
    </div>
  );
}
