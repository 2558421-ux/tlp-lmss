import React, { useState, useEffect } from 'react';
import { db, ref, set, get, push, remove, update } from '../firebaseConfig';
import { auth } from '../firebaseConfig';
import './AdminColleges.css';

const AdminColleges = ({ navigate }) => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCollege, setEditingCollege] = useState(null);
  const [toasts, setToasts] = useState([]);
  
  // New college form state
  const [newCollege, setNewCollege] = useState({
    name: '',
    description: '',
    location: '',
    contactEmail: '',
    contactPhone: '',
    active: true
  });

  // Fetch all colleges on component mount
  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    const collegesRef = ref(db, 'colleges');
    const snapshot = await get(collegesRef);
    
    if (snapshot.exists()) {
      const collegesData = snapshot.val();
      // Convert to array and sort by name
      const collegesList = Object.entries(collegesData)
        .map(([id, college]) => ({
          id,
          ...college
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setColleges(collegesList);
    } else {
      setColleges([]);
    }
    setLoading(false);
  };

  // Toast notification functions
  const showToast = (type, message) => {
    const id = Date.now().toString();
    const newToast = { id, type, message };
    
    setToasts(prev => [...prev, newToast]);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingCollege) {
      setEditingCollege(prev => ({ ...prev, [name]: value }));
    } else {
      setNewCollege(prev => ({ ...prev, [name]: value }));
    }
  };

  const createCollege = async () => {
    if (!newCollege.name.trim()) {
      showToast('error', 'Please enter a college name');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      showToast('error', 'You must be logged in to create a college');
      return;
    }

    const collegeRef = push(ref(db, 'colleges'));
    const collegeId = collegeRef.key;

    const collegeData = {
      name: newCollege.name.trim(),
      description: newCollege.description.trim() || '',
      location: newCollege.location.trim() || '',
      contactEmail: newCollege.contactEmail.trim() || '',
      contactPhone: newCollege.contactPhone.trim() || '',
      active: true,
      createdBy: currentUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await set(collegeRef, collegeData);
      
      // Reset form
      setNewCollege({
        name: '',
        description: '',
        location: '',
        contactEmail: '',
        contactPhone: '',
        active: true
      });

      // Refresh list
      fetchColleges();
      showToast('success', 'College created successfully!');
    } catch (error) {
      console.error('Error creating college:', error);
      showToast('error', 'Failed to create college. Please try again.');
    }
  };

  const updateCollege = async () => {
    if (!editingCollege) return;

    const updateData = {
      ...editingCollege,
      updatedAt: new Date().toISOString()
    };

    try {
      await set(ref(db, `colleges/${editingCollege.id}`), updateData);
      setEditingCollege(null);
      fetchColleges();
      showToast('success', 'College updated successfully!');
    } catch (error) {
      console.error('Error updating college:', error);
      showToast('error', 'Failed to update college. Please try again.');
    }
  };

  const deleteCollege = async (collegeId) => {
    if (window.confirm('Are you sure you want to delete this college? This action cannot be undone.')) {
      try {
        // Check if college has any centres first (for future implementation)
        const centresRef = ref(db, `colleges/${collegeId}/centres`);
        const centresSnapshot = await get(centresRef);
        
        if (centresSnapshot.exists() && Object.keys(centresSnapshot.val()).length > 0) {
          showToast('error', 'Cannot delete college. It contains centres. Please delete centres first.');
          return;
        }
        
        await remove(ref(db, `colleges/${collegeId}`));
        fetchColleges();
        showToast('success', 'College deleted successfully!');
      } catch (error) {
        console.error('Error deleting college:', error);
        showToast('error', 'Failed to delete college. Please try again.');
      }
    }
  };

  const toggleActiveStatus = async (collegeId, currentStatus) => {
    try {
      await update(ref(db, `colleges/${collegeId}`), {
        active: !currentStatus,
        updatedAt: new Date().toISOString()
      });
      fetchColleges();
      showToast('success', `College ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
    } catch (error) {
      console.error('Error toggling college status:', error);
      showToast('error', 'Failed to update college status.');
    }
  };

  const startEdit = (college) => {
    setEditingCollege({ ...college });
  };

  const cancelEdit = () => {
    setEditingCollege(null);
  };

  if (loading) return <div className="loading">Loading colleges...</div>;

  return (
    <div className="admin-colleges">
      <div className="colleges-header">
        <h2>College Management</h2>
        <p className="subtitle">Add, edit, and manage colleges in the system</p>
      </div>

      {/* Create New College Form */}
      <div className="create-college-form">
        <h2>Add New College</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>College Name *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g., College of Education and Teaching"
              value={newCollege.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="e.g., Johannesburg, Gauteng"
              value={newCollege.location}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              placeholder="college@email.com"
              value={newCollege.contactEmail}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Phone</label>
            <input
              type="tel"
              name="contactPhone"
              placeholder="+27 11 123 4567"
              value={newCollege.contactPhone}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Brief description of the college..."
              value={newCollege.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        <button onClick={createCollege} className="btn-create">
          Create College
        </button>
      </div>

      {/* Colleges List */}
      <div className="colleges-list">
        <div className="list-header">
          <h4>All Colleges ({colleges.length})</h4>
          <div className="stats">
            <span className="stat-badge">
              Active: {colleges.filter(c => c.active).length}
            </span>
            <span className="stat-badge">
              Total: {colleges.length}
            </span>
          </div>
        </div>
        
        {colleges.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"></div>
            <p>No colleges created yet. Create your first college above!</p>
          </div>
        ) : (
          <div className="colleges-grid">
            {colleges.map(college => (
              <div key={college.id} className={`college-card ${!college.active ? 'inactive' : ''}`}>
                {editingCollege?.id === college.id ? (
                  // Edit Mode
                  <div className="edit-form">
                    <input
                      type="text"
                      name="name"
                      value={editingCollege.name}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="College Name"
                    />
                    <input
                      type="text"
                      name="location"
                      value={editingCollege.location}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Location"
                    />
                    <input
                      type="email"
                      name="contactEmail"
                      value={editingCollege.contactEmail}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Email"
                    />
                    <input
                      type="tel"
                      name="contactPhone"
                      value={editingCollege.contactPhone}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Phone"
                    />
                    <textarea
                      name="description"
                      value={editingCollege.description}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Description"
                      rows="2"
                    />
                    <div className="edit-actions">
                      <button onClick={updateCollege} className="btn-save">Save</button>
                      <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <>
                    <div className="college-header">
                      <div className="college-status">
                        <span 
                          className={`status-dot ${college.active ? 'active' : 'inactive'}`}
                          onClick={() => toggleActiveStatus(college.id, college.active)}
                          title="Click to toggle status"
                        />
                        <h4>{college.name}</h4>
                      </div>
                      <span className="college-location">
                        {college.location || 'No location specified'}
                      </span>
                    </div>
                    
                    {college.description && (
                      <p className="college-description">{college.description}</p>
                    )}
                    
                    <div className="college-contacts">
                      {college.contactEmail && (
                        <div className="contact-item">
                          <span className="contact-icon"></span>
                          <a href={`mailto:${college.contactEmail}`}>{college.contactEmail}</a>
                        </div>
                      )}
                      {college.contactPhone && (
                        <div className="contact-item">
                          <span className="contact-icon"></span>
                          <span>{college.contactPhone}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="college-meta">
                      <span className="meta-item">
                        Created: {new Date(college.createdAt).toLocaleDateString()}
                      </span>
                      <span className="meta-item">
                        By: {college.createdBy?.substring(0, 8) || 'Admin'}...
                      </span>
                    </div>
                    
                    <div className="college-actions">
                      <button onClick={() => startEdit(college)} className="btn-edit">
                        Edit
                      </button>
                      <button onClick={() => deleteCollege(college.id)} className="btn-delete">
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <div className="toast-header">
              <span className="toast-icon">
                {toast.type === 'success' ? '✓' : 
                 toast.type === 'error' ? '✗' : 
                 toast.type === 'warning' ? '!' : 'i'}
              </span>
              <span className="toast-title">
                {toast.type === 'success' ? 'Success' : 
                 toast.type === 'error' ? 'Error' : 
                 toast.type === 'warning' ? 'Warning' : 'Info'}
              </span>
            </div>
            <p className="toast-message">{toast.message}</p>
            <button 
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminColleges;