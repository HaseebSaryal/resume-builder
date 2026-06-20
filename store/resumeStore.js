import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateCompletion } from '../lib/atsAnalyzer';

const generateId = () => Math.random().toString(36).slice(2, 11);

const SNAPSHOT_KEYS = [
  'personalInfo', 'summary', 'experiences', 'education', 'skills',
  'projects', 'certifications', 'languages', 'awards', 'volunteer',
  'courses', 'references', 'customSections', 'targetRole',
  'activeSections', 'hiddenSections', 'activeTemplate', 'accentColor', 'fontFamily',
];

const VERSION_SNAPSHOT_KEYS = [
  ...SNAPSHOT_KEYS,
  'coverLetter', 'jobDescription',
];

function takeSnapshot(state, keys = SNAPSHOT_KEYS) {
  const snap = {};
  keys.forEach((key) => {
    snap[key] = JSON.parse(JSON.stringify(state[key]));
  });
  return snap;
}

const defaultPersonal = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  github: '',
  portfolio: '',
  photo: null,
};

const defaultSkills = {
  technical: [],
  soft: [],
  tools: [],
};

export const SECTION_TYPES = {
  summary: { id: 'summary', label: 'Summary / Objective', icon: '📋' },
  experience: { id: 'experience', label: 'Work Experience', icon: '💼' },
  education: { id: 'education', label: 'Education', icon: '🎓' },
  skills: { id: 'skills', label: 'Skills', icon: '🛠️' },
  projects: { id: 'projects', label: 'Projects', icon: '🚀' },
  certifications: { id: 'certifications', label: 'Certifications', icon: '📜' },
  languages: { id: 'languages', label: 'Languages', icon: '🌍' },
  awards: { id: 'awards', label: 'Awards & Achievements', icon: '🏆' },
  volunteer: { id: 'volunteer', label: 'Volunteer Work', icon: '❤️' },
  courses: { id: 'courses', label: 'Courses & Training', icon: '📚' },
  references: { id: 'references', label: 'References', icon: '📞' },
  social: { id: 'social', label: 'Social Links', icon: '🔗' },
  custom: { id: 'custom', label: 'Custom Section', icon: '✨' },
};

export const useResumeStore = create(
  persist(
    (set, get) => ({
      mode: 'ai',
      personalInfo: { ...defaultPersonal },
      summary: '',
      experiences: [],
      education: [],
      skills: { ...defaultSkills },
      projects: [],
      certifications: [],
      languages: [],
      awards: [],
      volunteer: [],
      courses: [],
      references: { availableOnRequest: true, items: [] },
      customSections: [],
      targetRole: '',
      experienceLevel: 'mid',
      industry: 'tech',
      activeTemplate: 'modern',
      accentColor: '#6965db',
      fontFamily: 'inter',
      activeSections: ['summary', 'experience', 'education', 'skills'],
      hiddenSections: [],
      activeStep: 1,
      isGenerating: false,
      generationStatus: '',
      generatedResume: null,
      zoom: 100,
      editingSection: 'personal',
      activeEditorSection: null,
      historyPast: [],
      historyFuture: [],
      lastSavedAt: null,
      jobDescription: '',
      atsAnalysis: null,
      previewTab: 'preview',
      jobMatchResult: null,
      coverLetter: {
        greeting: '',
        opening: '',
        body: '',
        closing: '',
        signOff: 'Sincerely,',
        companyName: '',
        hiringManager: '',
        template: 'modern',
        tone: 'professional',
      },
      savedVersions: [],

      pushHistory: () =>
        set((s) => ({
          historyPast: [...s.historyPast.slice(-49), takeSnapshot(s)],
          historyFuture: [],
        })),

      undo: () => {
        const { historyPast, historyFuture } = get();
        if (historyPast.length === 0) return false;
        const current = takeSnapshot(get());
        const previous = historyPast[historyPast.length - 1];
        set({
          ...previous,
          historyPast: historyPast.slice(0, -1),
          historyFuture: [current, ...historyFuture],
        });
        return true;
      },

      redo: () => {
        const { historyPast, historyFuture } = get();
        if (historyFuture.length === 0) return false;
        const current = takeSnapshot(get());
        const next = historyFuture[0];
        set({
          ...next,
          historyPast: [...historyPast, current],
          historyFuture: historyFuture.slice(1),
        });
        return true;
      },

      canUndo: () => get().historyPast.length > 0,
      canRedo: () => get().historyFuture.length > 0,

      setLastSavedAt: (lastSavedAt) => set({ lastSavedAt }),
      setJobDescription: (jobDescription) => set({ jobDescription }),
      setAtsAnalysis: (atsAnalysis) => set({ atsAnalysis }),
      setPreviewTab: (previewTab) => set({ previewTab }),
      setJobMatchResult: (jobMatchResult) => set({ jobMatchResult }),
      setCoverLetter: (coverLetter) =>
        set((s) => ({ coverLetter: { ...s.coverLetter, ...coverLetter } })),

      saveVersion: (name) => {
        const s = get();
        const version = {
          id: generateId(),
          name: name || `Version ${s.savedVersions.length + 1}`,
          createdAt: new Date().toISOString(),
          snapshot: takeSnapshot(s, VERSION_SNAPSHOT_KEYS),
        };
        set({ savedVersions: [version, ...s.savedVersions].slice(0, 20) });
        return version;
      },

      restoreVersion: (id) => {
        const version = get().savedVersions.find((v) => v.id === id);
        if (!version) return false;
        get().pushHistory();
        set({ ...version.snapshot });
        return true;
      },

      deleteVersion: (id) =>
        set((s) => ({
          savedVersions: s.savedVersions.filter((v) => v.id !== id),
        })),

      applyTailoredResume: (tailored) => {
        get().pushHistory();
        const updates = {};
        if (tailored.summary) updates.summary = tailored.summary;
        if (tailored.skillsToAdd) {
          const s = get();
          const technical = [...s.skills.technical];
          (tailored.skillsToAdd.technical || []).forEach((skill) => {
            const name = typeof skill === 'string' ? skill : skill.name;
            if (!technical.some((t) => (typeof t === 'string' ? t : t.name) === name)) {
              technical.push(typeof skill === 'string' ? { name: skill, level: 'Intermediate' } : skill);
            }
          });
          const tools = [...new Set([...s.skills.tools, ...(tailored.skillsToAdd.tools || [])])];
          updates.skills = { ...s.skills, technical, tools };
        }
        set(updates);
        if (tailored.experienceUpdates?.length) {
          tailored.experienceUpdates.forEach((exp) => {
            if (exp.id && exp.bullets) {
              get().updateExperience(exp.id, { bullets: exp.bullets });
            }
          });
        }
      },

      applyMissingKeywords: (keywords) => {
        if (!keywords?.length) return;
        get().pushHistory();
        const s = get();
        const technical = [...s.skills.technical];
        keywords.forEach((kw) => {
          if (!technical.some((t) => (typeof t === 'string' ? t : t.name).toLowerCase() === kw.toLowerCase())) {
            technical.push({ name: kw, level: 'Intermediate' });
          }
        });
        set({ skills: { ...s.skills, technical } });
      },

      getCompletionPercentage: () => calculateCompletion(get()),

      setMode: (mode) => set({ mode }),
      setPersonalInfo: (info) =>
        set((s) => ({ personalInfo: { ...s.personalInfo, ...info } })),
      setSummary: (summary) => set({ summary }),
      setTargetRole: (targetRole) => set({ targetRole }),
      setExperienceLevel: (experienceLevel) => set({ experienceLevel }),
      setIndustry: (industry) => set({ industry }),
      setActiveTemplate: (activeTemplate) => set({ activeTemplate }),
      setAccentColor: (accentColor) => set({ accentColor }),
      setFontFamily: (fontFamily) => set({ fontFamily }),
      setZoom: (zoom) => set({ zoom }),
      setActiveStep: (activeStep) => set({ activeStep }),
      setIsGenerating: (isGenerating) => set({ isGenerating }),
      setGenerationStatus: (generationStatus) => set({ generationStatus }),
      setGeneratedResume: (generatedResume) => set({ generatedResume }),
      setEditingSection: (editingSection) => set({ editingSection }),
      setActiveEditorSection: (activeEditorSection) => set({ activeEditorSection }),

      setSkills: (skills) =>
        set((s) => ({ skills: { ...s.skills, ...skills } })),

      addExperience: () =>
        set((s) => ({
          experiences: [
            ...s.experiences,
            {
              id: generateId(),
              company: '',
              title: '',
              employmentType: 'Full-time',
              startMonth: '',
              startYear: '',
              endMonth: '',
              endYear: '',
              current: false,
              location: '',
              description: '',
              bullets: [''],
            },
          ],
        })),

      updateExperience: (id, data) =>
        set((s) => ({
          experiences: s.experiences.map((e) =>
            e.id === id ? { ...e, ...data } : e
          ),
        })),

      removeExperience: (id) => {
        get().pushHistory();
        set((s) => ({
          experiences: s.experiences.filter((e) => e.id !== id),
        }));
      },
      reorderExperiences: (experiences) => set({ experiences }),

      addEducation: () =>
        set((s) => ({
          education: [
            ...s.education,
            {
              id: generateId(),
              institution: '',
              degreeType: 'BS',
              field: '',
              startYear: '',
              endYear: '',
              grade: '',
              courses: '',
              achievements: '',
            },
          ],
        })),

      updateEducation: (id, data) =>
        set((s) => ({
          education: s.education.map((e) =>
            e.id === id ? { ...e, ...data } : e
          ),
        })),

      removeEducation: (id) =>
        set((s) => ({
          education: s.education.filter((e) => e.id !== id),
        })),

      addProject: () =>
        set((s) => ({
          projects: [
            ...s.projects,
            {
              id: generateId(),
              name: '',
              type: 'Personal',
              technologies: [],
              liveUrl: '',
              githubUrl: '',
              description: '',
              startDate: '',
              endDate: '',
            },
          ],
        })),

      updateProject: (id, data) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        })),

      removeProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
        })),

      addCertification: () =>
        set((s) => ({
          certifications: [
            ...s.certifications,
            {
              id: generateId(),
              name: '',
              issuer: '',
              issueDate: '',
              expiryDate: '',
              credentialId: '',
              credentialUrl: '',
            },
          ],
        })),

      updateCertification: (id, data) =>
        set((s) => ({
          certifications: s.certifications.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        })),

      removeCertification: (id) =>
        set((s) => ({
          certifications: s.certifications.filter((c) => c.id !== id),
        })),

      addLanguage: () =>
        set((s) => ({
          languages: [
            ...s.languages,
            { id: generateId(), name: '', proficiency: 'Fluent' },
          ],
        })),

      updateLanguage: (id, data) =>
        set((s) => ({
          languages: s.languages.map((l) =>
            l.id === id ? { ...l, ...data } : l
          ),
        })),

      removeLanguage: (id) =>
        set((s) => ({
          languages: s.languages.filter((l) => l.id !== id),
        })),

      addAward: () =>
        set((s) => ({
          awards: [
            ...s.awards,
            {
              id: generateId(),
              name: '',
              issuer: '',
              date: '',
              description: '',
            },
          ],
        })),

      updateAward: (id, data) =>
        set((s) => ({
          awards: s.awards.map((a) => (a.id === id ? { ...a, ...data } : a)),
        })),

      removeAward: (id) =>
        set((s) => ({
          awards: s.awards.filter((a) => a.id !== id),
        })),

      addVolunteer: () =>
        set((s) => ({
          volunteer: [
            ...s.volunteer,
            {
              id: generateId(),
              organization: '',
              role: '',
              duration: '',
              description: '',
            },
          ],
        })),

      updateVolunteer: (id, data) =>
        set((s) => ({
          volunteer: s.volunteer.map((v) =>
            v.id === id ? { ...v, ...data } : v
          ),
        })),

      removeVolunteer: (id) =>
        set((s) => ({
          volunteer: s.volunteer.filter((v) => v.id !== id),
        })),

      addCourse: () =>
        set((s) => ({
          courses: [
            ...s.courses,
            {
              id: generateId(),
              name: '',
              platform: 'Coursera',
              completionDate: '',
              certificateUrl: '',
            },
          ],
        })),

      updateCourse: (id, data) =>
        set((s) => ({
          courses: s.courses.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        })),

      removeCourse: (id) =>
        set((s) => ({
          courses: s.courses.filter((c) => c.id !== id),
        })),

      setReferences: (references) => set({ references }),

      addReference: () =>
        set((s) => ({
          references: {
            ...s.references,
            availableOnRequest: false,
            items: [
              ...s.references.items,
              {
                id: generateId(),
                name: '',
                title: '',
                company: '',
                email: '',
                phone: '',
              },
            ],
          },
        })),

      updateReference: (id, data) =>
        set((s) => ({
          references: {
            ...s.references,
            items: s.references.items.map((r) =>
              r.id === id ? { ...r, ...data } : r
            ),
          },
        })),

      removeReference: (id) =>
        set((s) => ({
          references: {
            ...s.references,
            items: s.references.items.filter((r) => r.id !== id),
          },
        })),

      addCustomSection: (title = 'Custom Section') =>
        set((s) => {
          const id = generateId();
          return {
            customSections: [
              ...s.customSections,
              {
                id,
                title,
                contentType: 'list',
                items: [''],
              },
            ],
            activeSections: [...s.activeSections, `custom-${id}`],
          };
        }),

      updateCustomSection: (id, data) =>
        set((s) => ({
          customSections: s.customSections.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        })),

      removeCustomSection: (id) =>
        set((s) => ({
          customSections: s.customSections.filter((c) => c.id !== id),
          activeSections: s.activeSections.filter(
            (sec) => sec !== `custom-${id}`
          ),
        })),

      addSection: (sectionId) =>
        set((s) => {
          if (s.activeSections.includes(sectionId)) return s;
          if (sectionId === 'custom') {
            get().addCustomSection();
            return {};
          }
          return { activeSections: [...s.activeSections, sectionId] };
        }),

      removeSection: (sectionId) =>
        set((s) => ({
          activeSections: s.activeSections.filter((id) => id !== sectionId),
        })),

      reorderSections: (activeSections) => {
        get().pushHistory();
        set({ activeSections });
      },

      toggleSectionVisibility: (sectionId) =>
        set((s) => ({
          hiddenSections: s.hiddenSections.includes(sectionId)
            ? s.hiddenSections.filter((id) => id !== sectionId)
            : [...s.hiddenSections, sectionId],
        })),

      applyGeneratedResume: (data) => {
        set({
          generatedResume: data,
          summary: data.summary || get().summary,
          experiences: data.experiences || get().experiences,
          education: data.education || get().education,
          skills: data.skills || get().skills,
          projects: data.projects || get().projects,
          certifications: data.certifications || get().certifications,
        });
      },

     applySmartResume: (data) => {
  get().pushHistory();
  set((s) => {
    // 🔥 Dynamically activeSections build karo based on AI response
    const newActiveSections = ['summary', 'experience', 'education', 'skills'];
    
    // Agar projects hain to add karo
    if (data.projects?.length > 0) {
      newActiveSections.push('projects');
    }
    
    // Agar certifications hain to add karo
    if (data.certifications?.length > 0) {
      newActiveSections.push('certifications');
    }
    
    // Agar languages hain to add karo
    if (data.languages?.length > 0) {
      newActiveSections.push('languages');
    }
    
    // Agar awards hain to add karo
    if (data.awards?.length > 0) {
      newActiveSections.push('awards');
    }
    
    return {
      personalInfo: { 
        ...s.personalInfo, 
        ...(data.personalInfo || {}) 
      },
      summary: data.summary || s.summary,
      targetRole: data.targetRole || s.targetRole,
      experienceLevel: data.experienceLevel || s.experienceLevel,
      industry: data.industry || s.industry,
      experiences: data.experiences?.length ? data.experiences : s.experiences,
      education: data.education?.length ? data.education : s.education,
      skills: data.skills || s.skills,
      projects: data.projects?.length ? data.projects : s.projects,
      certifications: data.certifications?.length ? data.certifications : s.certifications,
      languages: data.languages?.length ? data.languages : s.languages,
      awards: data.awards?.length ? data.awards : s.awards,
      // 🔥 YEH IMPORTANT LINE HAI
      activeSections: [...new Set([...s.activeSections, ...newActiveSections])],
      activeStep: 6,
    };
  });
},

      getResumeData: () => {
        const s = get();
        return {
          personalInfo: s.personalInfo,
          summary: s.summary,
          experiences: s.experiences,
          education: s.education,
          skills: s.skills,
          projects: s.projects,
          certifications: s.certifications,
          languages: s.languages,
          awards: s.awards,
          volunteer: s.volunteer,
          courses: s.courses,
          references: s.references,
          customSections: s.customSections,
          targetRole: s.targetRole,
          experienceLevel: s.experienceLevel,
          industry: s.industry,
        };
      },

      resetStore: () =>
        set({
          personalInfo: { ...defaultPersonal },
          summary: '',
          experiences: [],
          education: [],
          skills: { technical: [], soft: [], tools: [] },
          projects: [],
          certifications: [],
          languages: [],
          awards: [],
          volunteer: [],
          courses: [],
          references: { availableOnRequest: true, items: [] },
          customSections: [],
          generatedResume: null,
          activeStep: 1,
          isGenerating: false,
        }),
    }),
    {
      name: 'resume-builder-storage',
      partialize: (state) => ({
        personalInfo: state.personalInfo,
        summary: state.summary,
        experiences: state.experiences,
        education: state.education,
        skills: state.skills,
        projects: state.projects,
        certifications: state.certifications,
        languages: state.languages,
        awards: state.awards,
        volunteer: state.volunteer,
        courses: state.courses,
        references: state.references,
        customSections: state.customSections,
        activeTemplate: state.activeTemplate,
        accentColor: state.accentColor,
        fontFamily: state.fontFamily,
        activeSections: state.activeSections,
        hiddenSections: state.hiddenSections,
        jobDescription: state.jobDescription,
        coverLetter: state.coverLetter,
        savedVersions: state.savedVersions,
        targetRole: state.targetRole,
      }),
    }
  )
);
