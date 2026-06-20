'use client';
import { useResumeStore } from '../store/resumeStore';

export function useInlineEdit() {
  const store = useResumeStore();

  return {
    updatePersonal: (field, value) => {
      store.pushHistory();
      store.setPersonalInfo({ [field]: value });
    },
    updateSummary: (value) => {
      store.pushHistory();
      store.setSummary(value);
    },
    updateExperienceField: (id, field, value) => {
      store.pushHistory();
      store.updateExperience(id, { [field]: value });
    },
    updateExperienceBullet: (expId, bulletIndex, value) => {
      store.pushHistory();
      const exp = store.experiences.find((e) => e.id === expId);
      if (!exp) return;
      const newBullets = [...exp.bullets];
      newBullets[bulletIndex] = value;
      store.updateExperience(expId, { bullets: newBullets });
    },
    updateEducationField: (id, field, value) => {
      store.pushHistory();
      store.updateEducation(id, { [field]: value });
    },
    updateProjectField: (id, field, value) => {
      store.pushHistory();
      store.updateProject(id, { [field]: value });
    },
  };
}