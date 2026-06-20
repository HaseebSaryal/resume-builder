'use client';

import { useResumeStore } from '../../store/resumeStore';

const PRESETS = [
  { color: '#6965db', name: 'Purple' },
  { color: '#2563eb', name: 'Blue' },
  { color: '#16a34a', name: 'Green' },
  { color: '#dc2626', name: 'Red' },
  { color: '#ea580c', name: 'Orange' },
  { color: '#0d9488', name: 'Teal' },
  { color: '#1e3a5f', name: 'Navy' },
  { color: '#171717', name: 'Black' },
];

export default function ColorPicker() {
  const { accentColor, setAccentColor } = useResumeStore();

  return (
    <div className="flex items-center gap-1">
      {PRESETS.map((p) => (
        <button
          key={p.color}
          onClick={() => setAccentColor(p.color)}
          title={p.name}
          className={`w-6 h-6 rounded-full border-2 transition-transform ${
            accentColor === p.color ? 'border-white ring-2 ring-offset-1 ring-zinc-400 scale-110' : 'border-transparent'
          }`}
          style={{ backgroundColor: p.color }}
        />
      ))}
      <input
        type="color"
        value={accentColor}
        onChange={(e) => setAccentColor(e.target.value)}
        className="w-6 h-6 rounded cursor-pointer border-0 p-0"
        title="Custom color"
      />
    </div>
  );
}
