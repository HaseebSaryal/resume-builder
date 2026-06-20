'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../store/resumeStore';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-sm';

const PLATFORMS = ['Coursera', 'Udemy', 'edX', 'Other'];

export default function CoursesEditor() {
  const { courses, addCourse, updateCourse, removeCourse } = useResumeStore();

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Courses & Training</h2>
        <button onClick={addCourse} className="flex items-center gap-1 text-sm text-[#6965db]">
          <Plus className="w-4 h-4" /> Add Course
        </button>
      </div>
      {courses.map((course) => (
        <div key={course.id} className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl space-y-2">
          <div className="flex justify-end">
            <button onClick={() => removeCourse(course.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
          </div>
          <input className={inputClass} placeholder="Course Name" value={course.name} onChange={(e) => updateCourse(course.id, { name: e.target.value })} />
          <select className={inputClass} value={course.platform} onChange={(e) => updateCourse(course.id, { platform: e.target.value })}>
            {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
          </select>
          <input className={inputClass} placeholder="Completion Date" value={course.completionDate} onChange={(e) => updateCourse(course.id, { completionDate: e.target.value })} />
          <input className={inputClass} placeholder="Certificate URL" value={course.certificateUrl} onChange={(e) => updateCourse(course.id, { certificateUrl: e.target.value })} />
        </div>
      ))}
    </div>
  );
}
