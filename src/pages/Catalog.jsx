import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Catalog.css';

export default function Catalog() {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('/api/courses.json');
        const data = await response.json();
        setCourses(data);
        setFilteredCourses(data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  useEffect(() => {
    const filtered = courses.filter((course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  if (loading) {
    return (
      <div data-testid="catalog-page" className="catalog-container">
        <div className="loading">Loading courses...</div>
      </div>
    );
  }

  return (
    <div data-testid="catalog-page" className="catalog-container">
      <div className="catalog-header">
        <h1>Course Catalog</h1>
        <input
          type="text"
          data-testid="search-input"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="course-card-link"
            >
              <div data-testid={`course-card-${course.id}`} className="course-card">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="course-thumbnail"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Crect fill="%23ddd" width="200" height="120"/%3E%3C/svg%3E';
                  }}
                />
                <div className="course-info">
                  <h2 className="course-title">{course.title}</h2>
                  <p className="course-instructor">By {course.instructor}</p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="no-results">No courses found matching your search.</div>
        )}
      </div>
    </div>
  );
}
