import React, { useState, useEffect } from 'react';
import { db, ref, set, get, push, remove, update } from '../firebaseConfig';
import { auth } from '../firebaseConfig';
import './AdminSubjects.css';

const AdminSubjects = ({ navigate }) => {
  const [subjects, setSubjects] = useState([]);
  const [courses, setCourses] = useState([]);
  const [centres, setCentres] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSubject, setEditingSubject] = useState(null);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedCentreId, setSelectedCentreId] = useState('');
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  
  // New subject form state
  const [newSubject, setNewSubject] = useState({
    name: '',
    courseId: '',
    code: '',
    description: '',
    credits: '',
    hours: '',
    semester: '1', // 1, 2, 3, etc.
    type: 'core', // core, elective, practical
    active: true
  });

  // Subject types
  const subjectTypes = [
    { value: 'core', label: 'Core Subject', icon: '📘' },
    { value: 'elective', label: 'Elective Subject', icon: '📗' },
    { value: 'practical', label: 'Practical/Workshop', icon: '🔧' },
    { value: 'theoretical', label: 'Theoretical', icon: '📚' }
  ];

  // Semesters
  const semesters = [
    { value: '1', label: 'Semester 1' },
    { value: '2', label: 'Semester 2' },
    { value: '3', label: 'Semester 3' },
    { value: '4', label: 'Semester 4' },
    { value: '5', label: 'Semester 5' },
    { value: '6', label: 'Semester 6' }
  ];

  // Fetch all data on component mount
  useEffect(() => {
    fetchColleges();
    fetchCentres();
    fetchCourses();
    fetchSubjects();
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
        .filter(college => college.active)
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
        .filter(centre => centre.active)
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setCentres(centresList);
    }
  };

  const fetchCourses = async () => {
    const coursesRef = ref(db, 'courses');
    const snapshot = await get(coursesRef);
    
    if (snapshot.exists()) {
      const coursesData = snapshot.val();
      const coursesList = Object.entries(coursesData)
        .map(([id, course]) => ({
          id,
          ...course
        }))
        .filter(course => course.active)
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setCourses(coursesList);
    }
  };

  const fetchSubjects = async () => {
    const subjectsRef = ref(db, 'subjects');
    const snapshot = await get(subjectsRef);
    
    if (snapshot.exists()) {
      const subjectsData = snapshot.val();
      const subjectsList = Object.entries(subjectsData)
        .map(([id, subject]) => ({
          id,
          ...subject
        }))
        .sort((a, b) => {
          // Sort by semester first, then by name
          if (a.semester !== b.semester) {
            return parseInt(a.semester) - parseInt(b.semester);
          }
          return a.name.localeCompare(b.name);
        });
      
      setSubjects(subjectsList);
    } else {
      setSubjects([]);
    }
    setLoading(false);
  };

  // Get centres filtered by selected college
  const getFilteredCentres = () => {
    if (!selectedCollegeId) return centres;
    return centres.filter(centre => centre.collegeId === selectedCollegeId);
  };

  // Get courses filtered by selected centre
  const getFilteredCourses = () => {
    if (!selectedCentreId) return courses;
    return courses.filter(course => course.centreId === selectedCentreId);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingSubject) {
      setEditingSubject(prev => ({ ...prev, [name]: value }));
    } else {
      setNewSubject(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCollegeSelect = (collegeId) => {
    setSelectedCollegeId(collegeId);
    setSelectedCentreId(''); // Reset centre selection
    setSelectedCourseId(''); // Reset course selection
    setNewSubject(prev => ({ ...prev, courseId: '' }));
  };

  const handleCentreSelect = (centreId) => {
    setSelectedCentreId(centreId);
    setSelectedCourseId(''); // Reset course selection
    setNewSubject(prev => ({ ...prev, courseId: '' }));
  };

  const handleCourseSelect = (courseId) => {
    setSelectedCourseId(courseId);
    setNewSubject(prev => ({ ...prev, courseId }));
  };

  const getCollegeName = (collegeId) => {
    const college = colleges.find(c => c.id === collegeId);
    return college ? college.name : 'Unknown College';
  };

  const getCentreName = (centreId) => {
    const centre = centres.find(c => c.id === centreId);
    return centre ? centre.name : 'Unknown Centre';
  };

  const getCourseName = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.name : 'Unknown Course';
  };

  const getSubjectTypeLabel = (typeValue) => {
    const type = subjectTypes.find(t => t.value === typeValue);
    return type ? type.label : typeValue;
  };

  const getSubjectTypeIcon = (typeValue) => {
    const type = subjectTypes.find(t => t.value === typeValue);
    return type ? type.icon : '📄';
  };

  const createSubject = async () => {
    if (!newSubject.name.trim()) {
      alert('Please enter a subject name');
      return;
    }

    if (!newSubject.courseId) {
      alert('Please select a course');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      alert('You must be logged in to create a subject');
      return;
    }

    const subjectRef = push(ref(db, 'subjects'));
    const subjectId = subjectRef.key;

    const subjectData = {
      name: newSubject.name.trim(),
      courseId: newSubject.courseId,
      code: newSubject.code.trim() || '',
      description: newSubject.description.trim() || '',
      credits: newSubject.credits || '',
      hours: newSubject.hours || '',
      semester: newSubject.semester,
      type: newSubject.type,
      active: true,
      createdBy: currentUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await set(subjectRef, subjectData);
      
      // Reset form but keep selections
      setNewSubject({
        name: '',
        courseId: selectedCourseId,
        code: '',
        description: '',
        credits: '',
        hours: '',
        semester: '1',
        type: 'core',
        active: true
      });

      // Refresh list
      fetchSubjects();
      alert('Subject created successfully!');
    } catch (error) {
      console.error('Error creating subject:', error);
      alert('Failed to create subject. Please try again.');
    }
  };

  const updateSubject = async () => {
    if (!editingSubject) return;

    const updateData = {
      ...editingSubject,
      updatedAt: new Date().toISOString()
    };

    try {
      await set(ref(db, `subjects/${editingSubject.id}`), updateData);
      setEditingSubject(null);
      fetchSubjects();
      alert('Subject updated successfully!');
    } catch (error) {
      console.error('Error updating subject:', error);
      alert('Failed to update subject. Please try again.');
    }
  };

  const deleteSubject = async (subjectId) => {
    if (window.confirm('Are you sure you want to delete this subject? This action cannot be undone.')) {
      try {
        await remove(ref(db, `subjects/${subjectId}`));
        fetchSubjects();
        alert('Subject deleted successfully!');
      } catch (error) {
        console.error('Error deleting subject:', error);
        alert('Failed to delete subject. Please try again.');
      }
    }
  };

  const toggleActiveStatus = async (subjectId, currentStatus) => {
    try {
      await update(ref(db, `subjects/${subjectId}`), {
        active: !currentStatus,
        updatedAt: new Date().toISOString()
      });
      fetchSubjects();
    } catch (error) {
      console.error('Error toggling subject status:', error);
    }
  };

  const startEdit = (subject) => {
    setEditingSubject({ ...subject });
  };

  const cancelEdit = () => {
    setEditingSubject(null);
  };

  const filterSubjectsByCourse = () => {
    if (!selectedCourseId) {
      if (selectedCentreId) {
        // Filter by centre (all courses in this centre)
        const centreCourses = getFilteredCourses();
        const courseIds = centreCourses.map(c => c.id);
        return subjects.filter(subject => courseIds.includes(subject.courseId));
      }
      return subjects;
    }
    return subjects.filter(subject => subject.courseId === selectedCourseId);
  };

  const getSubjectsBySemester = () => {
    const filteredSubjects = filterSubjectsByCourse();
    const grouped = {};
    
    filteredSubjects.forEach(subject => {
      const semester = subject.semester || '0';
      if (!grouped[semester]) {
        grouped[semester] = [];
      }
      grouped[semester].push(subject);
    });
    
    return grouped;
  };

  if (loading) return <div className="loading">Loading subjects...</div>;

  const subjectsBySemester = getSubjectsBySemester();
  const semesterKeys = Object.keys(subjectsBySemester).sort((a, b) => parseInt(a) - parseInt(b));

  return (
    <div className="admin-subjects">
      <div className="subjects-header">
        <h2>📖 Subjects/Modules Management</h2>
        <p className="subtitle">Add, edit, and manage subjects under courses</p>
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
        {selectedCourseId && (
          <>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-item">
              {getCourseName(selectedCourseId)}
            </span>
          </>
        )}
      </div>

      {/* College, Centre & Course Selection */}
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

        <div className="course-selection">
          <h3>📚 Select Course</h3>
          <div className="course-buttons">
            <button 
              className={`course-btn ${!selectedCourseId ? 'active' : ''}`}
              onClick={() => handleCourseSelect('')}
            >
              All Courses
            </button>
            {getFilteredCourses().map(course => (
              <button
                key={course.id}
                className={`course-btn ${selectedCourseId === course.id ? 'active' : ''}`}
                onClick={() => handleCourseSelect(course.id)}
              >
                {course.name}
                <small>{getCentreName(course.centreId)}</small>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Create New Subject Form */}
      <div className="create-subject-form">
        <h3>➕ Add New Subject/Module</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Subject Name *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g., Classroom Management"
              value={newSubject.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Subject Code</label>
            <input
              type="text"
              name="code"
              placeholder="e.g., CM101"
              value={newSubject.code}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Course *</label>
            <select
              name="courseId"
              value={newSubject.courseId}
              onChange={handleInputChange}
              required
              disabled={getFilteredCourses().length === 0}
            >
              <option value="">Select a course</option>
              {getFilteredCourses().map(course => (
                <option key={course.id} value={course.id}>
                  {course.name} ({getCentreName(course.centreId)})
                </option>
              ))}
            </select>
            {getFilteredCourses().length === 0 && (
              <small className="form-hint">
                {selectedCentreId 
                  ? 'No active courses in selected centre' 
                  : 'Select a centre first to see courses'}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Semester</label>
            <select
              name="semester"
              value={newSubject.semester}
              onChange={handleInputChange}
            >
              {semesters.map(semester => (
                <option key={semester.value} value={semester.value}>
                  {semester.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Subject Type</label>
            <select
              name="type"
              value={newSubject.type}
              onChange={handleInputChange}
            >
              {subjectTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Credits</label>
            <input
              type="number"
              name="credits"
              placeholder="e.g., 15"
              value={newSubject.credits}
              onChange={handleInputChange}
              min="0"
              step="1"
            />
          </div>

          <div className="form-group">
            <label>Contact Hours</label>
            <input
              type="number"
              name="hours"
              placeholder="e.g., 45"
              value={newSubject.hours}
              onChange={handleInputChange}
              min="0"
              step="1"
            />
            <small className="form-hint">Total teaching hours</small>
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Brief description of the subject content..."
              value={newSubject.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        <button 
          onClick={createSubject} 
          className="btn-create"
          disabled={!newSubject.courseId}
        >
          Create Subject
        </button>
        {!newSubject.courseId && (
          <small className="form-hint">Please select a course first</small>
        )}
      </div>

      {/* Subjects List */}
      <div className="subjects-list">
        <div className="list-header">
          <h3>
            📋 {
              selectedCourseId 
                ? `Subjects in ${getCourseName(selectedCourseId)}`
                : selectedCentreId
                  ? `Subjects in ${getCentreName(selectedCentreId)}`
                  : selectedCollegeId
                    ? `Subjects in ${getCollegeName(selectedCollegeId)}`
                    : 'All Subjects'
            } ({filterSubjectsByCourse().length})
          </h3>
          <div className="stats">
            <span className="stat-badge">
              Active: {filterSubjectsByCourse().filter(s => s.active).length}
            </span>
            <span className="stat-badge">
              Total: {filterSubjectsByCourse().length}
            </span>
            <span className="stat-badge">
              Semesters: {semesterKeys.length}
            </span>
          </div>
        </div>
        
        {filterSubjectsByCourse().length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📖</div>
            <p>
              {selectedCourseId 
                ? `No subjects found for ${getCourseName(selectedCourseId)}. Create the first subject above!`
                : selectedCentreId
                  ? `No subjects found in ${getCentreName(selectedCentreId)}. Select a course and create a subject!`
                  : selectedCollegeId
                    ? `No subjects found in ${getCollegeName(selectedCollegeId)}. Select a centre and create a subject!`
                    : 'No subjects created yet. Select a course and create your first subject!'
              }
            </p>
          </div>
        ) : (
          <div className="semester-sections">
            {semesterKeys.map(semester => (
              <div key={semester} className="semester-section">
                <div className="semester-header">
                  <h4>📅 Semester {semester}</h4>
                  <span className="subject-count">
                    {subjectsBySemester[semester].length} subject(s)
                  </span>
                </div>
                
                <div className="subjects-grid">
                  {subjectsBySemester[semester].map(subject => (
                    <div key={subject.id} className={`subject-card ${!subject.active ? 'inactive' : ''}`}>
                      {editingSubject?.id === subject.id ? (
                        // Edit Mode
                        <div className="edit-form">
                          <input
                            type="text"
                            name="name"
                            value={editingSubject.name}
                            onChange={handleInputChange}
                            className="edit-input"
                            placeholder="Subject Name"
                          />
                          <input
                            type="text"
                            name="code"
                            value={editingSubject.code}
                            onChange={handleInputChange}
                            className="edit-input"
                            placeholder="Subject Code"
                          />
                          <select
                            name="courseId"
                            value={editingSubject.courseId}
                            onChange={handleInputChange}
                            className="edit-input"
                          >
                            {courses.map(course => (
                              <option key={course.id} value={course.id}>
                                {course.name} ({getCentreName(course.centreId)})
                              </option>
                            ))}
                          </select>
                          <select
                            name="semester"
                            value={editingSubject.semester}
                            onChange={handleInputChange}
                            className="edit-input"
                          >
                            {semesters.map(sem => (
                              <option key={sem.value} value={sem.value}>
                                {sem.label}
                              </option>
                            ))}
                          </select>
                          <select
                            name="type"
                            value={editingSubject.type}
                            onChange={handleInputChange}
                            className="edit-input"
                          >
                            {subjectTypes.map(type => (
                              <option key={type.value} value={type.value}>
                                {type.icon} {type.label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            name="credits"
                            value={editingSubject.credits}
                            onChange={handleInputChange}
                            className="edit-input"
                            placeholder="Credits"
                          />
                          <input
                            type="number"
                            name="hours"
                            value={editingSubject.hours}
                            onChange={handleInputChange}
                            className="edit-input"
                            placeholder="Hours"
                          />
                          <textarea
                            name="description"
                            value={editingSubject.description}
                            onChange={handleInputChange}
                            className="edit-input"
                            placeholder="Description"
                            rows="2"
                          />
                          <div className="edit-actions">
                            <button onClick={updateSubject} className="btn-save">Save</button>
                            <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <>
                          <div className="subject-header">
                            <div className="subject-status">
                              <span 
                                className={`status-dot ${subject.active ? 'active' : 'inactive'}`}
                                onClick={() => toggleActiveStatus(subject.id, subject.active)}
                                title="Click to toggle status"
                              />
                              <div className="subject-title-section">
                                <h5>{subject.name}</h5>
                                {subject.code && (
                                  <span className="subject-code">{subject.code}</span>
                                )}
                              </div>
                            </div>
                            <div className="subject-type-badge">
                              {getSubjectTypeIcon(subject.type)} {getSubjectTypeLabel(subject.type)}
                            </div>
                          </div>
                          
                          <div className="subject-course-info">
                            <span className="course-info">
                              📚 {getCourseName(subject.courseId)}
                            </span>
                          </div>
                          
                          {subject.description && (
                            <p className="subject-description">{subject.description}</p>
                          )}
                          
                          <div className="subject-details">
                            {subject.credits && (
                              <div className="detail-item">
                                <span className="detail-icon">⭐</span>
                                <span>{subject.credits} credits</span>
                              </div>
                            )}
                            
                            {subject.hours && (
                              <div className="detail-item">
                                <span className="detail-icon">⏱️</span>
                                <span>{subject.hours} hours</span>
                              </div>
                            )}
                            
                            {subject.semester && (
                              <div className="detail-item">
                                <span className="detail-icon">📅</span>
                                <span>Semester {subject.semester}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="subject-meta">
                            <span className="meta-item">
                              Created: {new Date(subject.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <div className="subject-actions">
                            <button onClick={() => startEdit(subject)} className="btn-edit">
                              ✏️ Edit
                            </button>
                            <button onClick={() => deleteSubject(subject.id)} className="btn-delete">
                              🗑️ Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSubjects;