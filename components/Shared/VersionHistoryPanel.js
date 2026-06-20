'use client';

import { useState } from 'react';
import { History, Save, RotateCcw, Trash2, Clock } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { useToast } from '../Providers/ToastProvider';

export default function VersionHistoryPanel() {
  const savedVersions = useResumeStore((s) => s.savedVersions);
  const saveVersion = useResumeStore((s) => s.saveVersion);
  const restoreVersion = useResumeStore((s) => s.restoreVersion);
  const deleteVersion = useResumeStore((s) => s.deleteVersion);
  const [versionName, setVersionName] = useState('');
  const { showToast } = useToast();

  const handleSave = () => {
    const version = saveVersion(versionName.trim() || undefined);
    setVersionName('');
    showToast(`Saved "${version.name}"`);
  };

  const handleRestore = (id, name) => {
    if (confirm(`Restore version "${name}"? Current changes will be saved to undo history.`)) {
      if (restoreVersion(id)) {
        showToast(`Restored "${name}"`);
      }
    }
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) +
      ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      <div>
        <h3 className="text-lg font-semibold flex items-center gap-2 text-zinc-900 dark:text-white">
          <History className="w-5 h-5 text-[#6965db]" />
          Version History
        </h3>
        <p className="text-xs text-zinc-500 mt-1">
          Save named snapshots of your resume. Up to 20 versions stored locally.
        </p>
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800"
          placeholder="Version name (optional)"
          value={versionName}
          onChange={(e) => setVersionName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        />
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg bg-[#6965db] text-white hover:bg-[#5854c7] transition-colors shrink-0"
        >
          <Save className="w-4 h-4" />
          Save
        </button>
      </div>

      {savedVersions.length === 0 ? (
        <div className="text-center py-12 text-zinc-400">
          <History className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm">No saved versions yet</p>
          <p className="text-xs mt-1">Save a version before major changes</p>
        </div>
      ) : (
        <div className="space-y-2">
          {savedVersions.map((version) => (
            <div
              key={version.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{version.name}</p>
                <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" />
                  {formatDate(version.createdAt)}
                </p>
              </div>
              <button
                onClick={() => handleRestore(version.id, version.name)}
                title="Restore"
                className="p-1.5 rounded-lg text-[#6965db] hover:bg-[#6965db]/10 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (confirm(`Delete "${version.name}"?`)) {
                    deleteVersion(version.id);
                    showToast('Version deleted');
                  }
                }}
                title="Delete"
                className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-700">
        Tip: Use Ctrl+Z for quick undo. Saved versions persist across browser sessions.
      </p>
    </div>
  );
}
