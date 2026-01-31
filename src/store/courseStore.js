import { create } from 'zustand';

export const useCourseStore = create((set, get) => ({
  courses: [],
  setCourses: (courses) => set({ courses }),
  
  getCourseById: (courseId) => {
    const state = get();
    return state.courses.find(c => c.id === parseInt(courseId));
  },
}));

export const usePlayerStore = create((set, get) => ({
  currentTime: 0,
  isPlaying: false,
  isMuted: false,
  
  setCurrentTime: (time) => set({ currentTime: time }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setIsMuted: (muted) => set({ isMuted: muted }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}));

export const useNotesStore = create((set, get) => ({
  notes: {},
  
  setNotes: (courseId, lessonId, notes) => {
    set((state) => ({
      notes: {
        ...state.notes,
        [`${courseId}-${lessonId}`]: notes,
      },
    }));
  },
  
  getNotes: (courseId, lessonId) => {
    const state = get();
    return state.notes[`${courseId}-${lessonId}`] || [];
  },
  
  addNote: (courseId, lessonId, note) => {
    const state = get();
    const key = `${courseId}-${lessonId}`;
    const currentNotes = state.notes[key] || [];
    set({
      notes: {
        ...state.notes,
        [key]: [...currentNotes, note],
      },
    });
  },
}));
