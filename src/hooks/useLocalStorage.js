import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};

export const useVideoProgress = (courseId, lessonId) => {
  const key = `progress-${courseId}-${lessonId}`;
  return useLocalStorage(key, 0);
};

export const useVideoNotes = (courseId, lessonId) => {
  const key = `notes-${courseId}-${lessonId}`;
  return useLocalStorage(key, []);
};
