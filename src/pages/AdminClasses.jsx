import React, { useState, useEffect } from 'react';
import { db, ref, set, get, push, remove } from '../firebaseConfig';
import { auth } from '../firebaseConfig';
import './AdminClasses.css';

const AdminClasses = ({ navigate }) => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingClass, setEditingClass] = useState(null);
  
  // New class form state
  const [newClass, setNewClass] = useState({
    title: '',
    dateTime: '',
    link: '',
    description: '',
    teacherId: ''
  });

  // Fetch all classes on component mount
  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    const classesRef = ref(db, 'classes');
    const snapshot = await get(classesRef);
    
    if (snapshot.exists()) {
      const classesData = snapshot.val();
      const classesList = Object.entries(classesData).map(([id, classData]) => ({
        id,
        ...classData
      }));
      setClasses(classesList);
    } else {
      setClasses([]);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingClass) {
      setEditingClass(prev => ({ ...prev, [name]: value }));
    } else {
      setNewClass(prev => ({ ...prev, [name]: value }));
    }
  };

  const createNewClass = async () => {
    if (!newClass.title.trim()) {
      alert('Please enter a class title');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const newClassRef = push(ref(db, 'classes'));
    const classId = newClassRef.key;

    await set(newClassRef, {
      title: newClass.title,
      dateTime: newClass.dateTime || '',
      link: newClass.link || '',
      description: newClass.description || '',
      teacherId: newClass.teacherId || '',
      createdBy: currentUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // Reset form
    setNewClass({
      title: '',
      dateTime: '',
      link: '',
      description: '',
      teacherId: ''
    });

    // Refresh list
    fetchClasses();
    alert('Class created successfully!');
  };

  const updateClass = async () => {
    if (!editingClass) return;

    await set(ref(db, `classes/${editingClass.id}`), {
      ...editingClass,
      updatedAt: new Date().toISOString()
    });

    setEditingClass(null);
    fetchClasses();
    alert('Class updated successfully!');
  };

  const deleteClass = async (classId) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      await remove(ref(db, `classes/${classId}`));
      fetchClasses();
      alert('Class deleted successfully!');
    }
  };

  const startEdit = (classItem) => {
    setEditingClass(classItem);
  };

  const cancelEdit = () => {
    setEditingClass(null);
  };

  if (loading) return <div className="loading">Loading classes...</div>;

  return (
    <div className="admin-classes">
      <h2>📚 Class Management</h2>
      <p className="subtitle">Create and manage classes for teachers and learners</p>

      {/* Create New Class Form */}
      <div className="create-class-form">
        <h3>➕ Create New Class</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Class Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g., Mathematics Grade 10"
              value={newClass.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date & Time</label>
            <input
              type="datetime-local"
              name="dateTime"
              value={newClass.dateTime}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Meeting Link</label>
            <input
              type="url"
              name="link"
              placeholder="https://zoom.us/j/..."
              value={newClass.link}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Class description..."
              value={newClass.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Assign Teacher (Optional)</label>
            <input
              type="text"
              name="teacherId"
              placeholder="Teacher's User ID"
              value={newClass.teacherId}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <button onClick={createNewClass} className="btn-create">
          Create Class
        </button>
      </div>

      {/* Classes List */}
      <div className="classes-list">
        <h3>📋 All Classes ({classes.length})</h3>
        
        {classes.length === 0 ? (
          <div className="empty-state">
            <p>No classes created yet. Create your first class above!</p>
          </div>
        ) : (
          <div className="classes-grid">
            {classes.map(cls => (
              <div key={cls.id} className="class-card">
                {editingClass?.id === cls.id ? (
                  // Edit Mode
                  <div className="edit-form">
                    <input
                      type="text"
                      name="title"
                      value={editingClass.title}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                    <input
                      type="datetime-local"
                      name="dateTime"
                      value={editingClass.dateTime}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                    <input
                      type="url"
                      name="link"
                      value={editingClass.link}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Meeting link"
                    />
                    <textarea
                      name="description"
                      value={editingClass.description}
                      onChange={handleInputChange}
                      className="edit-input"
                      rows="2"
                    />
                    <div className="edit-actions">
                      <button onClick={updateClass} className="btn-save">Save</button>
                      <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <>
                    <div className="class-header">
                      <h4>{cls.title}</h4>
                      <span className="class-date">
                        {cls.dateTime ? new Date(cls.dateTime).toLocaleString() : 'No date set'}
                      </span>
                    </div>
                    
                    {cls.description && (
                      <p className="class-description">{cls.description}</p>
                    )}
                    
                    {cls.link && (
                      <div className="class-link">
                        <a href={cls.link} target="_blank" rel="noopener noreferrer">
                          🔗 Join Class
                        </a>
                      </div>
                    )}
                    
                    <div className="class-meta">
                      <span className="meta-item">
                        Created: {new Date(cls.createdAt).toLocaleDateString()}
                      </span>
                      {cls.teacherId && (
                        <span className="meta-item">Teacher: {cls.teacherId.substring(0, 8)}...</span>
                      )}
                    </div>
                    
                    <div className="class-actions">
                      <button onClick={() => startEdit(cls)} className="btn-edit">
                        ✏️ Edit
                      </button>
                      <button onClick={() => deleteClass(cls.id)} className="btn-delete">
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

export default AdminClasses;