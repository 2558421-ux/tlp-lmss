import React, { useState, useEffect } from 'react';
import { db, ref, set, get, push, remove, update } from '../firebaseConfig';
import { auth } from '../firebaseConfig';
import './AdminCentres.css';

const AdminCentres = ({ navigate }) => {
  const [centres, setCentres] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCentre, setEditingCentre] = useState(null);
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  
  // New centre form state
  const [newCentre, setNewCentre] = useState({
    name: '',
    collegeId: '',
    description: '',
    address: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    capacity: '',
    active: true
  });

  // Fetch all colleges and centres on component mount
  useEffect(() => {
    fetchColleges();
    fetchCentres();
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
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setColleges(collegesList);
      
      // Set default selected college if none selected
      if (!selectedCollegeId && collegesList.length > 0) {
        setSelectedCollegeId(collegesList[0].id);
        setNewCentre(prev => ({ ...prev, collegeId: collegesList[0].id }));
      }
    }
  };

  const fetchCentres = async () => {
    const centresRef = ref(db, 'centres');
    const snapshot = await get(centresRef);
    
    if (snapshot.exists()) {
      const centresData = snapshot.val();
      // Convert to array and sort by name
      const centresList = Object.entries(centresData)
        .map(([id, centre]) => ({
          id,
          ...centre
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setCentres(centresList);
    } else {
      setCentres([]);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingCentre) {
      setEditingCentre(prev => ({ ...prev, [name]: value }));
    } else {
      setNewCentre(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCollegeSelect = (collegeId) => {
    setSelectedCollegeId(collegeId);
    setNewCentre(prev => ({ ...prev, collegeId }));
  };

  const getCollegeName = (collegeId) => {
    const college = colleges.find(c => c.id === collegeId);
    return college ? college.name : 'Unknown College';
  };

  const createCentre = async () => {
    if (!newCentre.name.trim()) {
      alert('Please enter a centre name');
      return;
    }

    if (!newCentre.collegeId) {
      alert('Please select a college');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      alert('You must be logged in to create a centre');
      return;
    }

    const centreRef = push(ref(db, 'centres'));
    const centreId = centreRef.key;

    const centreData = {
      name: newCentre.name.trim(),
      collegeId: newCentre.collegeId,
      description: newCentre.description.trim() || '',
      address: newCentre.address.trim() || '',
      contactPerson: newCentre.contactPerson.trim() || '',
      contactEmail: newCentre.contactEmail.trim() || '',
      contactPhone: newCentre.contactPhone.trim() || '',
      capacity: newCentre.capacity || '',
      active: true,
      createdBy: currentUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await set(centreRef, centreData);
      
      // Reset form but keep selected college
      setNewCentre({
        name: '',
        collegeId: selectedCollegeId,
        description: '',
        address: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        capacity: '',
        active: true
      });

      // Refresh list
      fetchCentres();
      alert('Centre created successfully!');
    } catch (error) {
      console.error('Error creating centre:', error);
      alert('Failed to create centre. Please try again.');
    }
  };

  const updateCentre = async () => {
    if (!editingCentre) return;

    const updateData = {
      ...editingCentre,
      updatedAt: new Date().toISOString()
    };

    try {
      await set(ref(db, `centres/${editingCentre.id}`), updateData);
      setEditingCentre(null);
      fetchCentres();
      alert('Centre updated successfully!');
    } catch (error) {
      console.error('Error updating centre:', error);
      alert('Failed to update centre. Please try again.');
    }
  };

  const deleteCentre = async (centreId) => {
    if (window.confirm('Are you sure you want to delete this centre? This action cannot be undone.')) {
      try {
        await remove(ref(db, `centres/${centreId}`));
        fetchCentres();
        alert('Centre deleted successfully!');
      } catch (error) {
        console.error('Error deleting centre:', error);
        alert('Failed to delete centre. Please try again.');
      }
    }
  };

  const toggleActiveStatus = async (centreId, currentStatus) => {
    try {
      await update(ref(db, `centres/${centreId}`), {
        active: !currentStatus,
        updatedAt: new Date().toISOString()
      });
      fetchCentres();
    } catch (error) {
      console.error('Error toggling centre status:', error);
    }
  };

  const startEdit = (centre) => {
    setEditingCentre({ ...centre });
  };

  const cancelEdit = () => {
    setEditingCentre(null);
  };

  const filterCentresByCollege = () => {
    if (!selectedCollegeId) return centres;
    return centres.filter(centre => centre.collegeId === selectedCollegeId);
  };

  if (loading) return <div className="loading">Loading centres...</div>;

  return (
    <div className="admin-centres">
      <div className="centres-header">
        <h2>🏢 Centres Management</h2>
        <p className="subtitle">Add, edit, and manage centres under colleges</p>
      </div>

      {/* College Selection */}
      <div className="college-filter-section">
        <h3>🎓 Select College</h3>
        <div className="college-selector">
          {colleges.length === 0 ? (
            <div className="no-colleges-warning">
              <p>⚠️ No colleges found. Please create colleges first.</p>
              <button onClick={() => navigate('admin_colleges')} className="btn-go-to-colleges">
                Go to Colleges Management
              </button>
            </div>
          ) : (
            <div className="college-buttons">
              <button 
                className={`college-btn ${!selectedCollegeId ? 'active' : ''}`}
                onClick={() => setSelectedCollegeId('')}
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
                  {!college.active && <span className="inactive-badge">Inactive</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {selectedCollegeId && (
          <div className="selected-college-info">
            <span>Selected: <strong>{getCollegeName(selectedCollegeId)}</strong></span>
            <span className="centre-count">
              Centres: {centres.filter(c => c.collegeId === selectedCollegeId).length}
            </span>
          </div>
        )}
      </div>

      {/* Create New Centre Form */}
      <div className="create-centre-form">
        <h3>➕ Add New Centre</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Centre Name *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g., ATDP Centre, Main Campus Centre"
              value={newCentre.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>College *</label>
            <select
              name="collegeId"
              value={newCentre.collegeId}
              onChange={handleInputChange}
              required
              disabled={colleges.length === 0}
            >
              <option value="">Select a college</option>
              {colleges.map(college => (
                <option key={college.id} value={college.id}>
                  {college.name} {!college.active && '(Inactive)'}
                </option>
              ))}
            </select>
            {colleges.length === 0 && (
              <small className="form-hint">
                No colleges available. Create colleges first.
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Full physical address"
              value={newCentre.address}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Person</label>
            <input
              type="text"
              name="contactPerson"
              placeholder="Centre manager or contact person"
              value={newCentre.contactPerson}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              placeholder="centre@email.com"
              value={newCentre.contactEmail}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Contact Phone</label>
            <input
              type="tel"
              name="contactPhone"
              placeholder="+27 11 123 4567"
              value={newCentre.contactPhone}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Capacity</label>
            <input
              type="number"
              name="capacity"
              placeholder="e.g., 500"
              value={newCentre.capacity}
              onChange={handleInputChange}
              min="0"
            />
            <small className="form-hint">Maximum number of students</small>
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Brief description of the centre..."
              value={newCentre.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        <button 
          onClick={createCentre} 
          className="btn-create"
          disabled={!newCentre.collegeId}
        >
          Create Centre
        </button>
        {!newCentre.collegeId && (
          <small className="form-hint">Please select a college first</small>
        )}
      </div>

      {/* Centres List */}
      <div className="centres-list">
        <div className="list-header">
          <h3>📋 {selectedCollegeId ? `Centres in ${getCollegeName(selectedCollegeId)}` : 'All Centres'} ({filterCentresByCollege().length})</h3>
          <div className="stats">
            <span className="stat-badge">
              Active: {filterCentresByCollege().filter(c => c.active).length}
            </span>
            <span className="stat-badge">
              Total: {filterCentresByCollege().length}
            </span>
          </div>
        </div>
        
        {filterCentresByCollege().length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏢</div>
            <p>
              {selectedCollegeId 
                ? `No centres found for ${getCollegeName(selectedCollegeId)}. Create the first centre above!`
                : 'No centres created yet. Select a college and create your first centre!'
              }
            </p>
          </div>
        ) : (
          <div className="centres-grid">
            {filterCentresByCollege().map(centre => (
              <div key={centre.id} className={`centre-card ${!centre.active ? 'inactive' : ''}`}>
                {editingCentre?.id === centre.id ? (
                  // Edit Mode
                  <div className="edit-form">
                    <input
                      type="text"
                      name="name"
                      value={editingCentre.name}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Centre Name"
                    />
                    <select
                      name="collegeId"
                      value={editingCentre.collegeId}
                      onChange={handleInputChange}
                      className="edit-input"
                    >
                      {colleges.map(college => (
                        <option key={college.id} value={college.id}>
                          {college.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      name="address"
                      value={editingCentre.address}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Address"
                    />
                    <input
                      type="text"
                      name="contactPerson"
                      value={editingCentre.contactPerson}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Contact Person"
                    />
                    <input
                      type="email"
                      name="contactEmail"
                      value={editingCentre.contactEmail}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Email"
                    />
                    <input
                      type="tel"
                      name="contactPhone"
                      value={editingCentre.contactPhone}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Phone"
                    />
                    <input
                      type="number"
                      name="capacity"
                      value={editingCentre.capacity}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Capacity"
                    />
                    <textarea
                      name="description"
                      value={editingCentre.description}
                      onChange={handleInputChange}
                      className="edit-input"
                      placeholder="Description"
                      rows="2"
                    />
                    <div className="edit-actions">
                      <button onClick={updateCentre} className="btn-save">Save</button>
                      <button onClick={cancelEdit} className="btn-cancel">Cancel</button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <>
                    <div className="centre-header">
                      <div className="centre-status">
                        <span 
                          className={`status-dot ${centre.active ? 'active' : 'inactive'}`}
                          onClick={() => toggleActiveStatus(centre.id, centre.active)}
                          title="Click to toggle status"
                        />
                        <h4>{centre.name}</h4>
                      </div>
                      <span className="centre-college">
                        🎓 {getCollegeName(centre.collegeId)}
                      </span>
                    </div>
                    
                    {centre.description && (
                      <p className="centre-description">{centre.description}</p>
                    )}
                    
                    <div className="centre-details">
                      {centre.address && (
                        <div className="detail-item">
                          <span className="detail-icon">📍</span>
                          <span>{centre.address}</span>
                        </div>
                      )}
                      
                      {centre.capacity && (
                        <div className="detail-item">
                          <span className="detail-icon">👥</span>
                          <span>Capacity: {centre.capacity} students</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="centre-contacts">
                      {centre.contactPerson && (
                        <div className="contact-item">
                          <span className="contact-icon">👤</span>
                          <span>{centre.contactPerson}</span>
                        </div>
                      )}
                      {centre.contactEmail && (
                        <div className="contact-item">
                          <span className="contact-icon">📧</span>
                          <a href={`mailto:${centre.contactEmail}`}>{centre.contactEmail}</a>
                        </div>
                      )}
                      {centre.contactPhone && (
                        <div className="contact-item">
                          <span className="contact-icon">📱</span>
                          <span>{centre.contactPhone}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="centre-meta">
                      <span className="meta-item">
                        📅 Created: {new Date(centre.createdAt).toLocaleDateString()}
                      </span>
                      {centre.updatedAt !== centre.createdAt && (
                        <span className="meta-item">
                          🔄 Updated: {new Date(centre.updatedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    
                    <div className="centre-actions">
                      <button onClick={() => startEdit(centre)} className="btn-edit">
                        ✏️ Edit
                      </button>
                      <button onClick={() => deleteCentre(centre.id)} className="btn-delete">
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

export default AdminCentres;