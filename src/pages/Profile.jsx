import React, { useState, useEffect } from 'react';
import { auth, db, ref, get, update } from '../firebaseConfig';
import './Profile.css';
import profileImage from '../assets/img/profile_three.png';
import appLogo from '../assets/img/tlp_logo.jpg';
import TeachersCourse from './TeachersCourse';
import StudentList from './StudentList';
import Settings from './Settings';

const Profile = ({ navigate }) => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    cell: '',  // Changed from 'phone' to match Firebase field
    role: '',
    organization: 'TLP APP',
    bio: ''
  });

  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch user data from Firebase on component mount
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        navigate('login');
        return;
      }

      const userRef = ref(db, `users/${currentUser.uid}`);
      const snapshot = await get(userRef);
      
      if (snapshot.exists()) {
        const userData = snapshot.val();
        setUser({
          name: userData.name || userData.email?.split('@')[0] || 'User',
          email: userData.email || currentUser.email || '',
          cell: userData.cell || '',
          role: userData.role || 'learner',
          organization: userData.organization || 'TLP APP',
          bio: userData.bio || 'No bio provided yet.',
          // Keep other fields that might exist
          ...userData
        });
      } else {
        // If user doesn't exist in database, create basic record
        const defaultUser = {
          name: currentUser.email?.split('@')[0] || 'User',
          email: currentUser.email || '',
          cell: '',
          role: 'learner',
          organization: 'TLP APP',
          bio: 'No bio provided yet.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        // Note: We can't write here without proper rules, just set local state
        setUser(defaultUser);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Failed to load profile data.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        setError('You must be logged in to update profile.');
        return;
      }

      setError('');
      setSuccess('');

      // Prepare updated data
      const updatedData = {
        ...user,
        updatedAt: new Date().toISOString()
      };

      // Update in Firebase
      const userRef = ref(db, `users/${currentUser.uid}`);
      await update(userRef, updatedData);

      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      
      // Refresh data
      fetchUserData();
      
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile. Please try again.');
    }
  };

  // Get role display name
  const getRoleDisplayName = (role) => {
    switch(role) {
      case 'admin': return 'Administrator';
      case 'teacher': return 'Teacher';
      case 'learner': return 'Student/Learner';
      case 'parent': return 'Parent';
      default: return role;
    }
  };

  // Get role-specific stats
  const getRoleStats = () => {
    switch(user.role) {
      case 'teacher':
        return [
          { label: 'Courses', value: '0' },
          { label: 'Students', value: '0' },
          { label: 'Rating', value: '4.8' }
        ];
      case 'learner':
        return [
          { label: 'Enrolled', value: '0' },
          { label: 'Completed', value: '0' },
          { label: 'Progress', value: '0%' }
        ];
      case 'admin':
        return [
          { label: 'Users', value: '0' },
          { label: 'Content', value: '0' },
          { label: 'Classes', value: '0' }
        ];
      default:
        return [
          { label: 'Courses', value: '0' },
          { label: 'Students', value: '0' },
          { label: 'Rating', value: '4.8' }
        ];
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-profile">
          <div className="loading-spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="logo-container">
          <img src={appLogo} alt="TLP APP Logo" className="app-logo" />
          <h1>TLP APP</h1>
        </div>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="message success">
          {success}
        </div>
      )}
      {error && (
        <div className="message error">
          {error}
        </div>
      )}

      <div className="profile-content">
        <div className="profile-sidebar">
          <div className="user-card">
            <div className="avatar-container">
              <img src={profileImage} alt="Profile" className="profile-avatar" />
              {isEditing && (
                <div className="avatar-edit">
                  <label htmlFor="avatar-upload">
                    <i className="fas fa-camera"></i>
                  </label>
                  <input type="file" id="avatar-upload" accept="image/*" style={{ display: 'none' }} />
                </div>
              )}
            </div>
            <h2>{user.name}</h2>
            <p className="user-role">{getRoleDisplayName(user.role)}</p>
            <p className="organization">{user.organization}</p>

            <div className="profile-stats">
              {getRoleStats().map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <nav className="profile-nav">
            <button 
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <i className="fas fa-user"></i> Profile
            </button>
            <button 
              className={`nav-item ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              <i className="fas fa-book"></i> Courses
            </button>
            <button 
              className={`nav-item ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              <i className="fas fa-users"></i> Students
            </button>
            <button 
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <i className="fas fa-cog"></i> Settings
            </button>
          </nav>
        </div>

        <div className="profile-main">
          <div className="profile-actions">
            {isEditing ? (
              <div className="edit-actions">
                <button className="btn-save" onClick={handleSave}>
                  Save Changes
                </button>
                <button className="btn-cancel" onClick={() => {
                  setIsEditing(false);
                  fetchUserData(); // Reset to original data
                }}>
                  Cancel
                </button>
              </div>
            ) : (
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                <i className="fas fa-edit"></i> Edit Profile
              </button>
            )}
          </div>

          {activeTab === 'profile' && (
            <div className="profile-details">
              <h3>Personal Information</h3>
              
              <div className="detail-group">
                <label>Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                ) : (
                  <p>{user.name || 'Not set'}</p>
                )}
              </div>

              <div className="detail-group">
                <label>Email Address</label>
                <p className="readonly-field">{user.email || 'Not set'}</p>
              </div>

              <div className="detail-group">
                <label>Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="cell"
                    value={user.cell}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                ) : (
                  <p>{user.cell || 'Not set'}</p>
                )}
              </div>

              <div className="detail-group">
                <label>Role</label>
                <p className="readonly-field">{getRoleDisplayName(user.role)}</p>
              </div>

              <div className="detail-group">
                <label>Organization</label>
                {isEditing ? (
                  <input 
                    type="text" 
                    name="organization" 
                    value={user.organization} 
                    onChange={handleInputChange}
                    placeholder="Enter your organization"
                  />
                ) : (
                  <p>{user.organization || 'TLP APP'}</p>
                )}
              </div>

              <div className="detail-group">
                <label>Bio</label>
                {isEditing ? (
                  <textarea 
                    name="bio" 
                    value={user.bio} 
                    onChange={handleInputChange} 
                    rows="4"
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <p>{user.bio || 'No bio provided yet.'}</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="tab-content">
              <h3>My Courses</h3>
              <TeachersCourse />
            </div>
          )}

          {activeTab === 'students' && (
            <div className="tab-content">
              <h3>My Students</h3>
              <StudentList />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="tab-content">
              <h3>Account Settings</h3>
              <Settings />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;