'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

export default function CertificationsEditor() {
  const { certifications, addCertification, updateCertification, removeCertification } = useResumeStore();

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Certifications</h2>
        <button onClick={addCertification} className="flex items-center gap-1 text-sm text-[#6965db]">
          <Plus className="w-4 h-4" /> Add Certification
        </button>
      </div>
      {certifications.map((cert) => (
        <div key={cert.id} className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl space-y-3">
          <div className="flex justify-end">
            <button onClick={() => removeCertification(cert.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
          </div>
          <input className={inputClass} placeholder="Certification Name" value={cert.name} onChange={(e) => updateCertification(cert.id, { name: e.target.value })} />
          <input className={inputClass} placeholder="Issuing Organization" value={cert.issuer} onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <input className={inputClass} placeholder="Issue Date" value={cert.issueDate} onChange={(e) => updateCertification(cert.id, { issueDate: e.target.value })} />
            <input className={inputClass} placeholder="Expiry Date" value={cert.expiryDate} onChange={(e) => updateCertification(cert.id, { expiryDate: e.target.value })} />
          </div>
          <input className={inputClass} placeholder="Credential ID" value={cert.credentialId} onChange={(e) => updateCertification(cert.id, { credentialId: e.target.value })} />
          <input className={inputClass} placeholder="Credential URL" value={cert.credentialUrl} onChange={(e) => updateCertification(cert.id, { credentialUrl: e.target.value })} />
        </div>
      ))}
    </div>
  );
}
