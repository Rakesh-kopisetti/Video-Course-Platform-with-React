import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/CourseDetail.css';
import { generateCertificate } from '../utils/certificateGenerator';
import { getProgress } from '../utils/localStorage';

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completionPercentage, setCompletionPercentage] = useState(0);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`/api/course_${courseId}.json`);
        const data = await response.json();
        setCourse(data);
        calculateCompletion(data);
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  const calculateCompletion = (courseData) => {
    if (!courseData.lessons || courseData.lessons.length === 0) {
      setCompletionPercentage(0);
      return;
    }

    const VIDEO_DURATION = 60; // Assume all videos are 60 seconds
    const COMPLETION_THRESHOLD = 0.95; // 95% watched

    let completedLessons = 0;
    courseData.lessons.forEach((lesson) => {
      const progress = getProgress(courseId, lesson.id);
      if (progress >= VIDEO_DURATION * COMPLETION_THRESHOLD) {
        completedLessons++;
      }
    });

    const percentage = (completedLessons / courseData.lessons.length) * 100;
    setCompletionPercentage(Math.round(percentage));
  };

  const handleGenerateCertificate = () => {
    if (course) {
      generateCertificate(course.title, 'Test User');
    }
  };

  if (loading) {
    return (
      <div data-testid="course-detail-page" className="course-detail-container">
        <div className="loading">Loading course...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div data-testid="course-detail-page" className="course-detail-container">
        <div className="error">Course not found.</div>
      </div>
    );
  }

  return (
    <div data-testid="course-detail-page" className="course-detail-container">
      <div className="course-header">
        <Link to="/" className="back-link">← Back to Catalog</Link>
        <h1 data-testid="course-title">{course.title}</h1>
        <p className="course-instructor">Instructor: {course.instructor}</p>
        <p className="course-description">{course.description}</p>
      </div>

      <div className="progress-section">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${completionPercentage}%` }}>
            {completionPercentage > 0 && `${completionPercentage}%`}
          </div>
        </div>
        <p className="progress-text">Course Completion: {completionPercentage}%</p>

        {completionPercentage === 100 && (
          <button
            data-testid="generate-certificate-button"
            className="certificate-button"
            onClick={handleGenerateCertificate}
          >
            Download Certificate
          </button>
        )}
      </div>

      <div className="lessons-section">
        <h2>Lessons</h2>
        <div className="lessons-list">
          {course.lessons && course.lessons.length > 0 ? (
            course.lessons.map((lesson) => {
              const progress = getProgress(courseId, lesson.id);
              const VIDEO_DURATION = 60;
              const completionPercent = Math.round((progress / VIDEO_DURATION) * 100);
              
              return (
                <Link
                  key={lesson.id}
                  to={`/courses/${courseId}/lessons/${lesson.id}`}
                  className="lesson-item-link"
                >
                  <div className="lesson-item">
                    <div className="lesson-info">
                      <h3 data-testid={`lesson-link-${lesson.id}`}>{lesson.title}</h3>
                      <p className="lesson-duration">{lesson.duration}</p>
                    </div>
                    <div className="lesson-progress">
                      <div className="mini-progress-bar">
                        <div className="mini-progress-fill" style={{ width: `${completionPercent}%` }}></div>
                      </div>
                      <span className="progress-percent">{completionPercent}%</span>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <p>No lessons available for this course.</p>
          )}
        </div>
      </div>
    </div>
  );
}
