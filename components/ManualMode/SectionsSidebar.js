'use client';

import { SECTION_TYPES } from '../../store/resumeStore';

export default function SectionsSidebar({ onAddSection }) {
  const available = Object.values(SECTION_TYPES);

  return (
    <div className="p-3">
      <h3 className="text-xs font-semibold uppercase text-zinc-500 mb-3">Available Sections</h3>
      <div className="space-y-2">
        {available.map((section) => (
          <button
            key={section.id}
            onClick={() => onAddSection(section.id)}
            className="w-full flex items-center justify-between p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#6965db] hover:bg-[#6965db]/5 transition-colors text-left text-sm"
          >
            <span>
              <span className="mr-2">{section.icon}</span>
              {section.label}
            </span>
            <span className="text-[#6965db] font-bold">+</span>
          </button>
        ))}
      </div>
    </div>
  );
}
