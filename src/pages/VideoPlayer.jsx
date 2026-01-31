import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/VideoPlayer.css';
import { useVideoPlayer } from '../hooks/useVideoPlayer';
import { useVideoNotes } from '../hooks/useLocalStorage';
import { getProgress, addNote } from '../utils/localStorage';
import { exposeGenerateCertificate } from '../utils/certificateGenerator';

export default function VideoPlayer() {
  const { courseId, lessonId } = useParams();
  const videoRef = useRef(null);
  const [course, setCourse] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useVideoNotes(courseId, lessonId);
  const [currentTime, setCurrentTime] = useState(0);
  const initialProgress = getProgress(courseId, lessonId);

  // Expose window function for initial playback time
  useEffect(() => {
    window.getInitialPlaybackTime = () => initialProgress || 0;
    exposeGenerateCertificate();

    return () => {
      delete window.getInitialPlaybackTime;
    };
  }, [initialProgress]);

  const { isPlaying, isMuted } = useVideoPlayer(videoRef, courseId, lessonId, initialProgress);

  useEffect(() => {
    const fetchCourseAndLesson = async () => {
      try {
        const courseResponse = await fetch(`/api/course_${courseId}.json`);
        const courseData = await courseResponse.json();
        setCourse(courseData);

        const foundLesson = courseData.lessons.find((l) => l.id === parseInt(lessonId));
        if (foundLesson) {
          setLesson(foundLesson);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseAndLesson();
  }, [courseId, lessonId]);

  const handleAddNote = () => {
    if (noteText.trim() && videoRef.current) {
      const newNote = addNote(courseId, lessonId, videoRef.current.currentTime, noteText);
      setNotes([...notes, newNote]);
      setNoteText('');
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  if (loading) {
    return (
      <div data-testid="video-player-page" className="video-player-container">
        <div className="loading">Loading video...</div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div data-testid="video-player-page" className="video-player-container">
        <div className="error">Lesson not found.</div>
      </div>
    );
  }

  return (
    <div data-testid="video-player-page" className="video-player-page">
      <div className="player-header">
        <Link to={`/courses/${courseId}`} className="back-link">
          ← Back to Course
        </Link>
      </div>

      <div className="player-content">
        <div className="main-player">
          <div data-testid="video-player-container" className="video-player-container">
            <video
              ref={videoRef}
              src={lesson.video_url}
              controls
              className="video"
              onTimeUpdate={handleTimeUpdate}
            />
          </div>

          <div className="video-info">
            <h1>{lesson.title}</h1>
            <p>Duration: {lesson.duration}</p>
            <p>Course: {course?.title}</p>
          </div>

          <div className="notes-section">
            <h2>Timestamped Notes</h2>
            <div className="note-input-group">
              <input
                type="text"
                data-testid="note-input"
                placeholder="Add a note at {Math.round(currentTime)}s..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddNote()}
                className="note-input"
              />
              <button
                data-testid="add-note-button"
                onClick={handleAddNote}
                className="add-note-button"
              >
                Add Note
              </button>
            </div>

            <div data-testid="notes-list" className="notes-list">
              {notes.length > 0 ? (
                notes.map((note, index) => (
                  <div key={index} className="note-item">
                    <span className="note-time">
                      {Math.floor(note.time / 60)}:{String(Math.round(note.time % 60)).padStart(2, '0')}
                    </span>
                    <p className="note-text">{note.text}</p>
                  </div>
                ))
              ) : (
                <p className="no-notes">No notes yet. Add one by clicking the button above!</p>
              )}
            </div>
          </div>
        </div>

        <aside className="sidebar">
          <h3>Course Lessons</h3>
          <div className="lessons-sidebar">
            {course?.lessons.map((l) => (
              <Link
                key={l.id}
                to={`/courses/${courseId}/lessons/${l.id}`}
                className={`lesson-sidebar-item ${l.id === parseInt(lessonId) ? 'active' : ''}`}
              >
                <div data-testid={l.id === parseInt(lessonId) ? 'current-lesson-item' : ''} className="lesson-sidebar-content">
                  <h4>{l.title}</h4>
                  <p>{l.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
