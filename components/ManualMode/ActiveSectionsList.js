'use client';

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { useResumeStore, SECTION_TYPES } from '../../store/resumeStore';

function getSectionLabel(sectionId, customSections) {
  if (sectionId.startsWith('custom-')) {
    const id = sectionId.replace('custom-', '');
    const custom = customSections.find((c) => c.id === id);
    return custom?.title || 'Custom Section';
  }
  return SECTION_TYPES[sectionId]?.label || sectionId;
}

function SortableSectionItem({ sectionId, label, isHidden, onEdit, onRemove, onToggleVisibility }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: sectionId });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-1 p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
    >
      <button {...attributes} {...listeners} className="cursor-grab text-zinc-400 p-0.5">
        <GripVertical className="w-4 h-4" />
      </button>
      <span className={`flex-1 truncate ${isHidden ? 'opacity-50 line-through' : ''}`}>{label}</span>
      <button onClick={() => onToggleVisibility(sectionId)} className="p-1 text-zinc-400 hover:text-zinc-600">
        {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
      </button>
      <button onClick={() => onEdit(sectionId)} className="p-1 text-[#6965db]">
        <Pencil className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => {
          if (confirm('Remove this section?')) onRemove(sectionId);
        }}
        className="p-1 text-red-500"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export default function ActiveSectionsList() {
  const {
    activeSections, customSections, hiddenSections,
    reorderSections, removeSection, toggleSectionVisibility, setActiveEditorSection,
  } = useResumeStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  return (
    <div className="p-3 border-t border-zinc-200 dark:border-zinc-800">
      <h3 className="text-xs font-semibold uppercase text-zinc-500 mb-3">Active Sections</h3>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={({ active, over }) => {
          if (over && active.id !== over.id) {
            const oldIndex = activeSections.indexOf(active.id);
            const newIndex = activeSections.indexOf(over.id);
            reorderSections(arrayMove(activeSections, oldIndex, newIndex));
          }
        }}
      >
        <SortableContext items={activeSections} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {activeSections.map((sectionId) => (
              <SortableSectionItem
                key={sectionId}
                sectionId={sectionId}
                label={getSectionLabel(sectionId, customSections)}
                isHidden={hiddenSections.includes(sectionId)}
                onEdit={setActiveEditorSection}
                onRemove={removeSection}
                onToggleVisibility={toggleSectionVisibility}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {activeSections.length === 0 && (
        <p className="text-xs text-zinc-500 text-center py-4">Add sections from above</p>
      )}
    </div>
  );
}
