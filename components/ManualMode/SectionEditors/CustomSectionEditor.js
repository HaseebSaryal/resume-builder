'use client';

import { useResumeStore } from '../../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

export default function CustomSectionEditor({ sectionId }) {
  const { customSections, updateCustomSection } = useResumeStore();
  const id = sectionId?.replace('custom-', '');
  const section = customSections.find((c) => c.id === id);

  if (!section) return <p className="p-4 text-zinc-500">Section not found</p>;

  const updateItem = (index, value) => {
    const items = [...section.items];
    items[index] = value;
    updateCustomSection(section.id, { items });
  };

  const addItem = () => {
    updateCustomSection(section.id, { items: [...section.items, ''] });
  };

  const removeItem = (index) => {
    updateCustomSection(section.id, { items: section.items.filter((_, i) => i !== index) });
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Custom Section</h2>
      <div>
        <label className="text-xs text-zinc-500">Section Title</label>
        <input
          className={inputClass}
          value={section.title}
          onChange={(e) => updateCustomSection(section.id, { title: e.target.value })}
        />
      </div>
      <div>
        <label className="text-xs text-zinc-500">Content Type</label>
        <select
          className={inputClass}
          value={section.contentType}
          onChange={(e) => updateCustomSection(section.id, { contentType: e.target.value })}
        >
          <option value="list">List</option>
          <option value="paragraph">Paragraph</option>
          <option value="table">Table</option>
        </select>
      </div>
      <div className="space-y-2">
        {section.items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              className={inputClass}
              value={item}
              onChange={(e) => updateItem(i, e.target.value)}
              placeholder="Item content"
            />
            <button onClick={() => removeItem(i)} className="text-red-500 px-2">×</button>
          </div>
        ))}
        <button onClick={addItem} className="text-sm text-[#6965db]">+ Add Item</button>
      </div>
    </div>
  );
}
