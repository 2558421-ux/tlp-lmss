import React, { useState, useEffect } from 'react';
import { db, ref, set, get, push, remove, update } from '../firebaseConfig';
import { auth } from '../firebaseConfig';
import './AdminContent.css';

const AdminContent = ({ navigate }) => {
  const [contentItems, setContentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);
  
  // New content form state
  const [newContent, setNewContent] = useState({
    title: '',
    type: 'upcoming', // Default to 'upcoming'
    link: '',
    description: '',
    active: true
  });

  // Content types
  const contentTypes = [
    { value: 'upcoming', label: 'Upcoming Session', icon: '📅' },
    { value: 'revision', label: 'Revision Material', icon: '📚' },
    { value: 'recording', label: 'Recording', icon: '🎥' }
  ];

  // Fetch all content on component mount
  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    const contentRef = ref(db, 'content');
    const snapshot = await get(contentRef);
    
    if (snapshot.exists()) {
      const contentData = snapshot.val();
      // Convert to array and sort by createdAt (newest first)
      const contentList = Object.entries(contentData)
        .map(([id, item]) => ({
          id,
          ...item
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setContentItems(contentList);
    } else {
      setContentItems([]);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingItem) {
      setEditingItem(prev => ({ ...prev, [name]: value }));
    } else {
      setNewContent(prev => ({ ...prev, [name]: value }));
    }
  };

  const createContent = async () => {
    if (!newContent.title.trim()) {
      alert('Please enter a title');
      return;
    }

    if (!newContent.link.trim()) {
      alert('Please enter a link');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      alert('You must be logged in to create content');
      return;
    }

    const contentRef = push(ref(db, 'content'));
    const contentId = contentRef.key;

    const contentData = {
      title: newContent.title.trim(),
      type: newContent.type,
      link: newContent.link.trim(),
      description: newContent.description.trim() || '',
      active: true,
      createdBy: currentUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await set(contentRef, contentData);
      
      // Reset form
      setNewContent({
        title: '',
        type: 'upcoming',
        link: '',
        description: '',
        active: true
      });

      // Refresh list
      fetchContent();
      alert('Content created successfully!');
    } catch (error) {
      console.error('Error creating content:', error);
      alert('Failed to create content. Please try again.');
    }
  };

  const updateContent = async () => {
    if (!editingItem) return;

    const updateData = {
      ...editingItem,
      updatedAt: new Date().toISOString()
    };

    try {
      await set(ref(db, `content/${editingItem.id}`), updateData);
      setEditingItem(null);
      fetchContent();
      alert('Content updated successfully!');
    } catch (error) {
      console.error('Error updating content:', error);
      alert('Failed to update content. Please try again.');
    }
  };

  const deleteContent = async (contentId) => {
    if (window.confirm('Are you sure you want to delete this content item?')) {
      try {
        // Soft delete: set active to false
        await update(ref(db, `content/${contentId}`), {
          active: false,
          updatedAt: new Date().toISOString()
        });
        
        // Alternatively, hard delete:
        // await remove(ref(db, `content/${contentId}`));
        
        fetchContent();
        alert('Content deleted successfully!');
      } catch (error) {
        console.error('Error deleting content:', error);
        alert('Failed to delete content. Please try again.');
      }
    }
  };

  const toggleActiveStatus = async (contentId, currentStatus) => {
    try {
      await update(ref(db, `content/${contentId}`), {
        active: !currentStatus,
        updatedAt: new Date().toISOString()
      });
      fetchContent();
    } catch (error) {
      console.error('Error toggling content status:', error);
    }
  };

  const startEdit = (item) => {
    setEditingItem({ ...item });
  };

  const cancelEdit = () => {
    setEditingItem(null);
  };

  if (loading) return <div className="loading">Loading content...</div>;

  return (
    <div className="admin-content">
      <div className="content-header">
        <h2>📚 Content Management</h2>
        <p className="subtitle">Add, edit, and delete learning content for all users</p>
      </div>

      {/* Create New Content Form */}
      <div className="create-content-form">
        <h3>➕ Add New Content</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g., Mathematics Revision Session"
              value={newContent.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Type *</label>
            <select
              name="type"
              value={newContent.type}
              onChange={handleInputChange}
              required
            >
              {contentTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Link *</label>
            <input
              type="url"
              name="link"
              placeholder="https://zoom.us/j/... or https://drive.google.com/..."
              value={newContent.link}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe this content item..."
              value={newContent.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        <button onClick={createContent} className="btn-create">
          Create Content
        </button>
      </div>

      {/* Content List */}
      <div className="content-list">
        <div className="list-header">
          <h3>📋 All Content Items ({contentItems.length})</h3>
          <div className="filter-options">
            <span className="filter-label">Show:</span>
            <button className="filter-btn active">All</button>
            <button className="filter-btn">Active Only</button>
          </div>
        </div>
        
        {contentItems.length === 0 ? (
          <div className="empty-state">
            <p>No content items yet. Create your first content item above!</p>
          </div>
        ) : (
          <div className="content-table-container">
            <table className="content-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Link</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {contentItems.map(item => (
                  <tr key={item.id} className={!item.active ? 'inactive' : ''}>
                    <td>
                      <span 
                        className={`status-badge ${item.active ? 'active' : 'inactive'}`}
                        onClick={() => toggleActiveStatus(item.id, item.active)}
                        title="Click to toggle status"
                      >
                        {item.active ? '✅ Active' : '❌ Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="content-title">
                        <strong>{item.title}</strong>
                        {item.description && (
                          <small>{item.description}</small>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`type-badge type-${item.type}`}>
                        {contentTypes.find(t => t.value === item.type)?.icon || '📄'} 
                        {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                      </span>
                    </td>
                    <td>
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="content-link"
                      >
                        🔗 Open
                      </a>
                    </td>
                    <td>
                      <small>{new Date(item.createdAt).toLocaleDateString()}</small>
                    </td>
                    <td>
                      <div className="content-actions">
                        <button 
                          onClick={() => startEdit(item)} 
                          className="btn-edit"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteContent(item.id)} 
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="edit-modal-overlay">
          <div className="edit-modal">
            <h3>✏️ Edit Content</h3>
            
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                name="title"
                value={editingItem.title}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Type *</label>
              <select
                name="type"
                value={editingItem.type}
                onChange={handleInputChange}
                required
              >
                {contentTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.icon} {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Link *</label>
              <input
                type="url"
                name="link"
                value={editingItem.link}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={editingItem.description}
                onChange={handleInputChange}
                rows="3"
              />
            </div>

            <div className="modal-actions">
              <button onClick={updateContent} className="btn-save">
                Save Changes
              </button>
              <button onClick={cancelEdit} className="btn-cancel">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContent;