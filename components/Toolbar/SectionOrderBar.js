'use client';

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { useResumeStore, SECTION_TYPES } from '../../store/resumeStore';

function getSectionLabel(sectionId, customSections) {
  if (sectionId.startsWith('custom-')) {
    const id = sectionId.replace('custom-', '');
    return customSections.find((c) => c.id === id)?.title || 'Custom';
  }
  return SECTION_TYPES[sectionId]?.label?.split(' ')[0] || sectionId;
}

function SortableChip({ id, label, isHidden }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs border shrink-0 ${
        isHidden
          ? 'opacity-40 border-zinc-200 dark:border-zinc-600 line-through'
          : 'border-[#6965db]/30 bg-[#6965db]/5 text-[#6965db]'
      }`}
    >
      <button {...attributes} {...listeners} className="cursor-grab text-zinc-400">
        <GripVertical className="w-3 h-3" />
      </button>
      {label}
    </div>
  );
}

export default function SectionOrderBar() {
  const { activeSections, customSections, hiddenSections, reorderSections } = useResumeStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  if (activeSections.length === 0) return null;

  return (
    <div className="px-3 py-2 border-b border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50">
      <p className="text-xs text-zinc-500 mb-1.5">Section order (drag to reorder preview)</p>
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
        <SortableContext items={activeSections} strategy={horizontalListSortingStrategy}>
          <div className="flex flex-wrap gap-1.5">
            {activeSections.map((sectionId) => (
              <SortableChip
                key={sectionId}
                id={sectionId}
                label={getSectionLabel(sectionId, customSections)}
                isHidden={hiddenSections.includes(sectionId)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
