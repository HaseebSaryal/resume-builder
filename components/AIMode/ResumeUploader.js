'use client';
import { useState, useRef } from 'react';
import { Upload, FileText, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';

export default function ResumeUploader({ onSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);
  const applySmartResume = useResumeStore((s) => s.applySmartResume);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|docx)$/i)) {
      setError('Only PDF and DOCX files are supported');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File too large. Max 5MB');
      return;
    }

    setFileName(file.name);
    setError('');
    setSuccess(false);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to parse resume');
      }

      applySmartResume(data.resume);
      setSuccess(true);
      
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1000);

    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-2xl border-2 border-dashed border-blue-500/30 bg-gradient-to-br from-blue-900/10 to-cyan-900/10 p-6">
      <div className="text-center">
        <div className="flex justify-center mb-3">
          {uploading ? (
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          ) : success ? (
            <CheckCircle className="w-12 h-12 text-green-500" />
          ) : (
            <Upload className="w-12 h-12 text-blue-500" />
          )}
        </div>

        <h3 className="text-lg font-bold mb-2 text-white">
          {success ? '✅ Resume Parsed!' : '📄 Upload Existing Resume'}
        </h3>

        <p className="text-sm text-gray-400 mb-4">
          {uploading 
            ? `Parsing ${fileName}...` 
            : 'Upload PDF or DOCX. AI will extract & let you edit/improve.'}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileSelect}
          className="hidden"
          disabled={uploading}
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold disabled:opacity-50 inline-flex items-center gap-2"
        >
          <FileText className="w-4 h-4" />
          {uploading ? 'Parsing...' : 'Choose File'}
        </button>

        {fileName && !uploading && !success && (
          <p className="text-xs text-gray-500 mt-2">📎 {fileName}</p>
        )}

        {error && (
          <div className="mt-3 flex items-center justify-center gap-2 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <p className="text-xs text-gray-500 mt-4">
          Supports: PDF, DOCX • Max 5MB
        </p>
      </div>
    </div>
  );
}