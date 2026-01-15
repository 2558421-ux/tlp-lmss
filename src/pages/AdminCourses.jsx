import React, { useState, useEffect } from 'react';
import { db, ref, set, get, push, remove, update } from '../firebaseConfig';
import { auth } from '../firebaseConfig';
import './AdminCourses.css';

const AdminCourses = ({ navigate }) => {
  const [courses, setCourses] = useState([]);
  const [centres, setCentres] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState(null);
  const [selectedCentreId, setSelectedCentreId] = useState('');
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  
  // New course form state
  const [newCourse, setNewCourse] = useState({
    name: '',
    centreId: '',
    code: '',
    description: '',
    duration: '',
    durationUnit: 'months', // months, weeks, years
    level: 'beginner', // beginner, intermediate, advanced
    credits: '',
    fee: '',
    active: true
  });

  // Duration units
  const durationUnits = [
    { value: 'weeks', label: 'Weeks' },
    { value: 'months', label: 'Months' },
    { value: 'years', label: 'Years' }
  ];

  // Course levels
  const courseLevels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  // Fetch all data on component mount
  useEffect(() => {
    fetchColleges();
    fetchCentres();
    fetchCourses();
  }, []);

  const fetchColleges = async () => {
    const collegesRef = ref(db, 'colleges');
    const snapshot = await get(collegesRef);
    
    if (snapshot.exists()) {
      const collegesData = snapshot.val();
      const collegesList = Object.entries(collegesData)
        .map(([id, college]) => ({
          id,
          ...college
        }))
        .filter(college => college.active) // Only show active colleges
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setColleges(collegesList);
    }
  };

  const fetchCentres = async () => {
    const centresRef = ref(db, 'centres');
    const snapshot = await get(centresRef);
    
    if (snapshot.exists()) {
      const centresData = snapshot.val();
      const centresList = Object.entries(centresData)
        .map(([id, centre]) => ({
          id,
          ...centre
        }))
        .filter(centre => centre.active) // Only show active centres
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setCentres(centresList);
      
      // Set default selected centre if none selected
      if (!selectedCentreId && centresList.length > 0) {
        setSelectedCentreId(centresList[0].id);
        setNewCourse(prev => ({ ...prev, centreId: centresList[0].id }));
      }
    }
  };

  const fetchCourses = async () => {
    const coursesRef = ref(db, 'courses');
    const snapshot = await get(coursesRef);
    
    if (snapshot.exists()) {
      const coursesData = snapshot.val();
      // Convert to array and sort by name
      const coursesList = Object.entries(coursesData)
        .map(([id, course]) => ({
          id,
          ...course
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setCourses(coursesList);
    } else {
      setCourses([]);
    }
    setLoading(false);
  };

  // Get centres filtered by selected college
  const getFilteredCentres = () => {
    if (!selectedCollegeId) return centres;
    return centres.filter(centre => centre.collegeId === selectedCollegeId);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingCourse) {
      setEditingCourse(prev => ({ ...prev, [name]: value }));
    } else {
      setNewCourse(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCollegeSelect = (collegeId) => {
    setSelectedCollegeId(collegeId);
    setSelectedCentreId(''); // Reset centre selection
    setNewCourse(prev => ({ ...prev, centreId: '' }));
  };

  const handleCentreSelect = (centreId) => {
    setSelectedCentreId(centreId);
    setNewCourse(prev => ({ ...prev, centreId }));
  };

  const getCollegeName = (collegeId) => {
    const college = colleges.find(c => c.id === collegeId);
    return college ? college.name : 'Unknown College';
  };

  const getCentreName = (centreId) => {
    const centre = centres.find(c => c.id === centreId);
    return centre ? centre.name : 'Unknown Centre';
  };

  const getCentreCollege = (centreId) => {
    const centre = centres.find(c => c.id === centreId);
    return centre ? getCollegeName(centre.collegeId) : '';
  };

  const createCourse = async () => {
    if (!newCourse.name.trim()) {
      alert('Please enter a course name');
      return;
    }

    if (!newCourse.centreId) {
      alert('Please select a centre');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      alert('You must be logged in to create a course');
      return;
    }

    const courseRef = push(ref(db, 'courses'));
    const courseId = courseRef.key;

    const courseData = {
      name: newCourse.name.trim(),
      centreId: newCourse.centreId,
      code: newCourse.code.trim() || '',
      description: newCourse.description.trim() || '',
      duration: newCourse.duration || '',
      durationUnit: newCourse.durationUnit,
      level: newCourse.level,
      credits: newCourse.credits || '',
      fee: newCourse.fee || '',
      active: true,
      createdBy: currentUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await set(courseRef, courseData);
      
      // Reset form but keep selections
      setNewCourse({
        name: '',
        centreId: selectedCentreId,
        code: '',
        description: '',
        duration: '',
        durationUnit: 'months',
        level: 'beginner',
        credits: '',
        fee: '',
        active: true
      });

      // Refresh list
      fetchCourses();
      alert('Course created successfully!');
    } catch (error) {
      console.error('Error creating course:', error);
      alert('Failed to create course. Please try again.');
    }
  };

  const updateCourse = async () => {
    if (!editingCourse) return;

    const updateData = {
      ...editingCourse,
      updatedAt: new Date().toISOString()
    };

    try {
      await set(ref(db, `courses/${editingCourse.id}`), updateData);
      setEditingCourse(null);
      fetchCourses();
      alert('Course updated successfully!');
    } catch (error) {
      console.error('Error updating course:', error);
      alert('Failed to update course. Please try again.');
    }
  };

  const deleteCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      try {
        await remove(ref(db, `courses/${courseId}`));
        fetchCourses();
        alert('Course deleted successfully!');
      } catch (error) {
        console.error('Error deleting course:', error);
        alert('Failed to delete course. Please try again.');
      }
    }
  };

  const toggleActiveStatus = async (courseId, currentStatus) => {
    try {
      await update(ref(db, `courses/${courseId}`), {
        active: !currentStatus,
        updatedAt: new Date().toISOString()
      });
      fetchCourses();
    } catch (error) {
      console.error('Error toggling course status:', error);
    }
  };

  const startEdit = (course) => {
    setEditingCourse({ ...course });
  };

  const cancelEdit = () => {
    setEditingCourse(null);
  };

  const filterCoursesByCentre = () => {
    if (!selectedCentreId) return courses;
    return courses.filter(course => course.centreId === selectedCentreId);
  };

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div className="admin-courses">
      <div className="courses-header">
        <h2>📚 Courses Management</h2>
        <p className="subtitle">Add, edit, and manage courses under centres</p>
      </div>

      {/* Navigation Breadcrumb */}
      <div className="navigation-breadcrumb">
        <span 
          className="breadcrumb-item" 
          onClick={() => setSelectedCollegeId('')}
        >
          Colleges
        </span>
        {selectedCollegeId && (
          <>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-item">
              {getCollegeName(selectedCollegeId)}
            </span>
          </>
        )}
        {selectedCentreId && (
          <>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-item">
              {getCentreName(selectedCentreId)}
            </span>
          </>
        )}
      </div>

      {/* College & Centre Selection */}
      <div className="selection-section">
        <div className="college-selection">
          <h3>🎓 Select College</h3>
          <div className="college-buttons">
            <button 
              className={`college-btn ${!selectedCollegeId ? 'active' : ''}`}
              onClick={() => handleCollegeSelect('')}
            >
              All Colleges
            </button>
            {colleges.map(college => (
              <button
                key={college.id}
                className={`college-btn ${selectedCollegeId === college.id ? 'active' : ''}`}
                onClick={() => handleCollegeSelect(college.id)}
              >
                {college.name}
              </button>
            ))}
          </div>
        </div>

        <div className="centre-selection">
          <h3>🏢 Select Centre</h3>
          <div className="centre-buttons">
            <button 
              className={`centre-btn ${!selectedCentreId ? 'active' : ''}`}
              onClick={() => handleCentreSelect('')}
            >
              All Centres
            </button>
            {getFilteredCentres().map(centre => (
              <button
                key={centre.id}
                className={`centre-btn ${selectedCentreId === centre.id ? 'active' : ''}`}
                onClick={() => handleCentreSelect(centre.id)}
              >
                {centre.name}
                <small>{getCollegeName(centre.collegeId)}</small>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Create New Course Form */}
      <div className="create-course-form">
        <h3>➕ Add New Course</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Course Name *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g., Teaching Practice Programme"
              value={newCourse.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Course Code</label>
            <input
              type="text"
              name="code"
              placeholder="e.g., TPP101"
              value={newCourse.code}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Centre *</label>
            <select
              name="centreId"
              value={newCourse.centreId}
              onChange={handleInputChange}
              required
              disabled={getFilteredCentres().length === 0}
            >
              <option value="">Select a centre</option>
              {getFilteredCentres().map(centre => (
                <option key={centre.id} value={centre.id}>
                  {centre.name} ({getCollegeName(centre.collegeId)})
                </option>
              ))}
            </select>
            {getFilteredCentres().length === 0 && (
              <small className="form-hint">
                {selectedCollegeId 
                  ? 'No active centres in selected college' 
                  : 'No active centres available'}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Duration</label>
            <div className="duration-input-group">
              <input
                type="number"
                name="duration"
                placeholder="e.g., 6"
                value={newCourse.duration}
                onChange={handleInputChange}
                min="1"
                className="duration-input"
              />
              <select
                name="durationUnit"
                value={newCourse.durationUnit}
                onChange={handleInputChange}
                className="duration-unit-select"
              >
                {durationUnits.map(unit => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Level</label>
            <select
              name="level"
              value={newCourse.level}
              onChange={handleInputChange}
            >
              {courseLevels.map(level => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Credits</label>
            <input
              type="number"
              name="credits"
              placeholder="e.g., 120"
              value={newCourse.credits}
              onChange={handleInputChange}
              min="0"
              step="1"
            />
          </div>

          <div className="form-group">
            <label>Fee (R)</label>
            <input
              type="number"
              name="fee"
              placeholder="e.g., 15000"
              value={newCourse.fee}
              onChange={handleInputChange}
              min="0"
              step="100"
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Brief description of the course..."
              value={newCourse.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        <button 
          onClick={createCourse} 
          className="btn-create"
          disabled={!newCourse.centreId}
        >
          Create Course
        </button>
        {!newCourse.centreId && (
          <small className="form-hint">Please select a centre first</small>
        )}
      </div>

      {/* Courses List */}
      <div className="courses-list">
        <div className="list-header">
          <h3>
            📋 {selectedCentreId 
              ? `Courses in ${getCentreName(selectedCentreId)}` 
              : selectedCollegeId
                ? `Courses in ${getCollegeName(selectedCollegeId)}`
                : 'All Courses'
            } ({filterCoursesByCentre().length})
          </h3>
          <div className="stats">
            <span className="stat-badge">
              Active: {filterCoursesByCentre().filter(c => c.active).length}
            </span>
            <span className="stat-badge">
              Total: {filterCoursesByCentre().length}
            </span>
          </div>
        </div>
        
        {filterCoursesByCentre().length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <p>
              {selectedCentreId 
                ? `No courses found for ${getCentreName(selectedCentreId)}. Create the first course above!`
                : selectedCollegeId
                  ? `No courses found in ${getCollegeName(selectedCollegeId)}. Select a centre and create a course!`
                  : 'No courses created yet. Select a centre and create your first course!'
              }
            </p>
          </div>
        ) : (
          <div className="courses-grid">
            {filterCoursesByCentre().map(course => (
              <div key={course.id} className={`course-card ${!course.active ? 'inactive' : ''}`}>
                {editingCourse?.id === course.id ? (
                  // Edit Mode
                  <div className="edit-form">
                    <input
                      type="text"
                      name="name"
                      value={editingCourse.name}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Course Name"
                    />
                    <input
                      type="text"
                      name="code"
                      value={editingCourse.code}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Course Code"
                    />
                    <select
                      name="centreId"
                      value={editingCourse.centreId}
                      onChange={handleInputChange}
                      className="edit-input"
                    >
                      {centres.map(centre => (
                        <option key={centre.id} value={centre.id}>
                          {centre.name} ({getCollegeName(centre.collegeId)})
                        </option>
                      ))}
                    </select>
                    <div className="edit-duration">
                      <input
                        type="number"
                        name="duration"
                        value={editingCourse.duration}
                        onChange={handleInputChange}
                        className="edit-input"
                        placeholder="Duration"
                      />
                      <select
                        name="durationUnit"
                        value={editingCourse.durationUnit}
                        onChange={handleInputChange}
                        className="edit-input"
                      >
                        {durationUnits.map(unit => (
                          <option key={unit.value} value={unit.value}>
                            {unit.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <select
                      name="level"
                      value={editingCourse.level}
                      onChange={handleInputChange}
                      className="edit-input"
                    >
                      {courseLevels.map(level => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      name="credits"
                      value={editingCourse.credits}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Credits"
                    />
                    <input
                      type="number"
                      name="fee"
                      value={editingCourse.fee}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Fee"
                    />
                    <textarea
                      name="description"
                      value={editingCourse.description}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Description"
                      rows="2"
                    />
                    <div className="edit-actions">
                      <button onClick={updateCourse} className="btn-save">Save</button>
                      <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <>
                    <div className="course-header">
                      <div className="course-status">
                        <span 
                          className={`status-dot ${course.active ? 'active' : 'inactive'}`}
                          onClick={() => toggleActiveStatus(course.id, course.active)}
                          title="Click to toggle status"
                        />
                        <div className="course-title-section">
                          <h4>{course.name}</h4>
                          {course.code && (
                            <span className="course-code">{course.code}</span>
                          )}
                        </div>
                      </div>
                      <div className="course-location">
                        <span className="course-centre">
                          🏢 {getCentreName(course.centreId)}
                        </span>
                        <span className="course-college">
                          🎓 {getCentreCollege(course.centreId)}
                        </span>
                      </div>
                    </div>
                    
                    {course.description && (
                      <p className="course-description">{course.description}</p>
                    )}
                    
                    <div className="course-details">
                      {course.duration && (
                        <div className="detail-item">
                          <span className="detail-icon">⏱️</span>
                          <span>{course.duration} {course.durationUnit}</span>
                        </div>
                      )}
                      
                      {course.level && (
                        <div className="detail-item">
                          <span className="detail-icon">📊</span>
                          <span className={`level-badge level-${course.level}`}>
                            {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                          </span>
                        </div>
                      )}
                      
                      {course.credits && (
                        <div className="detail-item">
                          <span className="detail-icon">⭐</span>
                          <span>{course.credits} credits</span>
                        </div>
                      )}
                      
                      {course.fee && (
                        <div className="detail-item">
                          <span className="detail-icon">💰</span>
                          <span>R {parseInt(course.fee).toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="course-meta">
                      <span className="meta-item">
                        📅 Created: {new Date(course.createdAt).toLocaleDateString()}
                      </span>
                      {course.updatedAt !== course.createdAt && (
                        <span className="meta-item">
                          🔄 Updated: {new Date(course.updatedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    
                    <div className="course-actions">
                      <button onClick={() => startEdit(course)} className="btn-edit">
                        ✏️ Edit
                      </button>
                      <button onClick={() => deleteCourse(course.id)} className="btn-delete">
                        🗑️ Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCourses;