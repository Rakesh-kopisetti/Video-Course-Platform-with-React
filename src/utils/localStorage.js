// Progress tracking
export const saveProgress = (courseId, lessonId, time) => {
  const key = `progress-${courseId}-${lessonId}`;
  localStorage.setItem(key, Math.round(time).toString());
};

export const getProgress = (courseId, lessonId) => {
  const key = `progress-${courseId}-${lessonId}`;
  const value = localStorage.getItem(key);
  return value ? parseInt(value) : 0;
};

// Notes
export const saveNotes = (courseId, lessonId, notes) => {
  const key = `notes-${courseId}-${lessonId}`;
  localStorage.setItem(key, JSON.stringify(notes));
};

export const getNotes = (courseId, lessonId) => {
  const key = `notes-${courseId}-${lessonId}`;
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : [];
};

export const addNote = (courseId, lessonId, time, text) => {
  const notes = getNotes(courseId, lessonId);
  const newNote = { time: Math.round(time), text };
  notes.push(newNote);
  saveNotes(courseId, lessonId, notes);
  return newNote;
};

// Certificate generation tracking
export const saveCertificateGenerated = (courseId, studentName) => {
  const key = `certificate-${courseId}`;
  localStorage.setItem(key, JSON.stringify({ studentName, timestamp: Date.now() }));
};

export const getCertificateGenerated = (courseId) => {
  const key = `certificate-${courseId}`;
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
};
