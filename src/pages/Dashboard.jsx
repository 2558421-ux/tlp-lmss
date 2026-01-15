import { useState, useEffect } from 'react';
import { auth, db, ref, onValue, get, set } from '../firebaseConfig';
import "./Dashboard.css";
import Footer from '../components/Footer';

// Initialize toast system if not available
if (!window.showToast) {
  window.showToast = (message, type = 'info') => {
    console.log(`[TOAST ${type.toUpperCase()}]: ${message}`);
    // You can implement a more sophisticated toast system here
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    toast.innerHTML = `
      <span>${message}</span>
      <button onclick="this.parentElement.remove()">×</button>
    `;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      background: ${type === 'success' ? '#4caf50' : 
                   type === 'error' ? '#f44336' : 
                   type === 'warning' ? '#ff9800' : '#2196f3'};
      color: white;
      border-radius: 4px;
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-width: 300px;
      max-width: 400px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease;
    `;
    
    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      .custom-toast button {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        margin-left: 10px;
        padding: 0 5px;
      }
      .custom-toast button:hover {
        opacity: 0.8;
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (toast.parentElement) {
        toast.remove();
      }
    }, 5000);
  };
}

// ==================== ROLE-SPECIFIC COMPONENTS ====================

// Learner Dashboard Components
const LearnerHome = ({ stats, userData }) => {
  const [contentItems, setContentItems] = useState([]);
  const [contentLoading, setContentLoading] = useState(true);
  const [learnerDetails, setLearnerDetails] = useState(null);

  // Fetch learner details on mount
  useEffect(() => {
    if (userData) {
      // Extract learner details from userData (already fetched from Firebase)
      const details = {
        collegeName: userData.collegeName || 'Not specified',
        centreName: userData.centreName || 'Not specified',
        courseName: userData.courseName || 'Not specified',
        grade: userData.grade || 'Not specified',
        province: userData.province || 'Not specified',
        collegeId: userData.collegeId,
        centreId: userData.centreId,
        courseId: userData.courseId
      };
      setLearnerDetails(details);
      
      console.log("📚 Learner details loaded:", details);
    }
  }, [userData]);

  // Content types definition
  const contentTypes = [
    { value: 'upcoming', label: 'Upcoming Session', icon: '📅' },
    { value: 'revision', label: 'Revision Material', icon: '📚' },
    { value: 'recording', label: 'Recording', icon: '🎥' }
  ];

  // Fetch content when component mounts
  useEffect(() => {
    const fetchContentItems = async () => {
      try {
        // Only fetch content if learner has a course
        if (userData?.courseId) {
          const contentRef = ref(db, 'content');
          const snapshot = await get(contentRef);
          
          if (snapshot.exists()) {
            const contentData = snapshot.val();
            // Filter content for learner's course
            const courseContent = Object.entries(contentData)
              .map(([id, item]) => ({ id, ...item }))
              .filter(item => 
                item.active && 
                (item.courseId === userData.courseId || 
                 item.collegeId === userData.collegeId)
              )
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            
            setContentItems(courseContent.slice(0, 5));
          } else {
            setContentItems([]);
          }
        } else {
          setContentItems([]);
        }
      } catch (error) {
        console.error('Error fetching content:', error);
        setContentItems([]);
      } finally {
        setContentLoading(false);
      }
    };

    fetchContentItems();
  }, [userData]);

  // Helper function to get type icon
  const getTypeIcon = (type) => {
    const foundType = contentTypes.find(t => t.value === type);
    return foundType ? foundType.icon : '📄';
  };

  // Helper function to get type label
  const getTypeLabel = (type) => {
    const foundType = contentTypes.find(t => t.value === type);
    return foundType ? foundType.label : type;
  };

  return (
    <div className="learner-dashboard">
      <div className="welcome-banner">
        <h1>Welcome back, {userData?.name || 'Learner'}! 👋</h1>
        <p>Your learning journey continues here. Let's make today productive!</p>
        
        {/* Learner Info Badge */}
        <div className="learner-info-badge">
          <span className="badge badge-learner">🎓 Grade {userData?.grade || 'N/A'}</span>
          <span className="status-badge active">✅ Active</span>
        </div>
      </div>
      
      {/* REAL DATA SECTION: College, Centre, Course */}
      <div className="institution-details">
        <h2>🏫 Your Institution Details</h2>
        <div className="details-grid">
          <div className="detail-card">
            <div className="detail-icon">
              <i className="fa fa-university"></i>
            </div>
            <div className="detail-content">
              <h3>College/School</h3>
              <p className="detail-value">{learnerDetails?.collegeName || 'Loading...'}</p>
              <small className="detail-label">Your registered institution</small>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">
              <i className="fa fa-map-marker-alt"></i>
            </div>
            <div className="detail-content">
              <h3>Centre</h3>
              <p className="detail-value">{learnerDetails?.centreName || 'Loading...'}</p>
              <small className="detail-label">Your learning centre</small>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">
              <i className="fa fa-book"></i>
            </div>
            <div className="detail-content">
              <h3>Course/Subject</h3>
              <p className="detail-value">{learnerDetails?.courseName || 'Loading...'}</p>
              <small className="detail-label">Your enrolled course</small>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-icon">
              <i className="fa fa-map"></i>
            </div>
            <div className="detail-content">
              <h3>Province</h3>
              <p className="detail-value">{learnerDetails?.province || 'Not specified'}</p>
              <small className="detail-label">Your location</small>
            </div>
          </div>
        </div>
      </div>
      
      {/* Learning Stats */}
      <div className="stats-overview">
        <h2>📊 Your Learning Progress</h2>
        <div className="cards-section">
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-book" />
              </div>
              <div className="card-details">
                <h3>Active Classes</h3>
                <p className="stat-value">{stats.activeClasses || 0}</p>
                <small>Based on your enrollment</small>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-tasks" />
              </div>
              <div className="card-details">
                <h3>Assignments Due</h3>
                <p className="stat-value">{stats.assignmentsDue || 0}</p>
                <small>Check your tasks</small>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-chart-line" />
              </div>
              <div className="card-details">
                <h3>Overall Progress</h3>
                <p className="stat-value">{stats.overallProgress || 0}%</p>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${stats.overallProgress || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content Section - REAL DATA */}
      <div className="content-section">
        <div className="section-header">
          <h2>📚 Your Course Content</h2>
          <p className="section-subtitle">Materials for {learnerDetails?.courseName || 'your course'}</p>
        </div>
        
        {contentLoading ? (
          <div className="loading-content">
            <div className="spinner"></div>
            <p>Loading your course content...</p>
          </div>
        ) : contentItems.length === 0 ? (
          <div className="no-content">
            <i className="fa fa-book-open fa-3x"></i>
            <h3>No Content Available Yet</h3>
            <p>Your teacher will upload materials for <strong>{learnerDetails?.courseName || 'your course'}</strong> soon.</p>
            <small>Check back later or contact your teacher</small>
          </div>
        ) : (
          <>
            <p className="content-count">
              Showing {contentItems.length} items for {learnerDetails?.courseName}
            </p>
            <div className="content-grid">
              {contentItems.map(item => (
                <div key={item.id} className={`content-card content-type-${item.type}`}>
                  <div className="content-card-header">
                    <span className="content-type-badge">
                      {getTypeIcon(item.type)} {getTypeLabel(item.type)}
                    </span>
                    {item.courseName && <span className="course-badge">{item.courseName}</span>}
                  </div>
                  
                  <div className="content-card-body">
                    <h3>{item.title}</h3>
                    
                    {item.description && (
                      <p className="content-description">{item.description}</p>
                    )}
                    
                    <div className="content-meta">
                      <div className="meta-item">
                        <i className="fa fa-calendar"></i>
                        <small>Added: {new Date(item.createdAt).toLocaleDateString()}</small>
                      </div>
                      {item.teacher && (
                        <div className="meta-item">
                          <i className="fa fa-chalkboard-teacher"></i>
                          <small>By: {item.teacher}</small>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="content-card-footer">
                    <a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="content-link-btn"
                      onClick={() => window.showToast(`Opening ${item.type}...`, 'info')}
                    >
                      {item.type === 'upcoming' ? '🎯 Join Session' : '📖 Open Content'}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      
      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>⚡ Quick Actions</h2>
        <div className="action-buttons">
          <button 
            className="action-btn"
            onClick={() => window.showToast('Opening your classes...', 'info')}
          >
            <i className="fa fa-chalkboard"></i> View My Classes
          </button>
          <button 
            className="action-btn"
            onClick={() => window.showToast('Checking assignments...', 'info')}
          >
            <i className="fa fa-tasks"></i> View Assignments
          </button>
          <button 
            className="action-btn"
            onClick={() => window.showToast('Loading materials...', 'info')}
          >
            <i className="fa fa-download"></i> Download Materials
          </button>
          <button 
            className="action-btn"
            onClick={() => window.showToast('Opening progress...', 'info')}
          >
            <i className="fa fa-chart-line"></i> View Progress
          </button>
        </div>
      </div>
    </div>
  );
};
// Parent Dashboard Components
const ParentHome = () => {
  return (
    <div className="parent-dashboard">
      <div className="welcome-banner">
        <h1>Welcome, Parent!</h1>
        <p>Monitor your child's progress</p>
      </div>
      
      <div className="cards-section">
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-child" />
            </div>
            <div className="card-details">
              <h3>Children Enrolled</h3>
              <p>2</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-chart-bar" />
            </div>
            <div className="card-details">
              <h3>Average Performance</h3>
              <p>85%</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-calendar" />
            </div>
            <div className="card-details">
              <h3>Upcoming Meetings</h3>
              <p>1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Teacher Dashboard Components
const TeacherHome = ({ stats, userData, navigate }) => {
  const [recentStudents, setRecentStudents] = useState([]);

  useEffect(() => {
    // Fetch recent students
    const fetchRecentStudents = async () => {
      try {
        const usersRef = ref(db, 'users');
        const snapshot = await get(usersRef);
        
        if (snapshot.exists()) {
          const users = snapshot.val();
          const learners = Object.entries(users)
            .map(([id, user]) => ({ id, ...user }))
            .filter(user => user.role === 'learner')
            .slice(0, 4); // Get first 4 learners
          
          setRecentStudents(learners);
        }
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };

    fetchRecentStudents();
  }, []);

  return (
    <div className="teacher-dashboard">
      <div className="welcome-banner">
        <h1>Welcome, {userData?.name || 'Teacher'}! 👨‍🏫</h1>
        <p>Manage your classes and students</p>
        <p style={{fontSize: '14px', color: '#666', marginTop: '10px'}}>
          Real data from database
        </p>
      </div>
      
      <div className="cards-section">
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-chalkboard-teacher" />
            </div>
            <div className="card-details">
              <h3>Active Classes</h3>
              <p>{stats.activeClasses || 0}</p>
              <small>Coming soon</small>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-users" />
            </div>
            <div className="card-details">
              <h3>Total Students</h3>
              <p>{stats.totalStudents || 0}</p>
              <small>Real count from database</small>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-clipboard-list" />
            </div>
            <div className="card-details">
              <h3>Assignments to Grade</h3>
              <p>{stats.assignmentsToGrade || 0}</p>
              <small>Coming soon</small>
            </div>
          </div>
        </div>
        
        {/* Optional: Show user breakdown */}
        <div className="card">
          <div className="card-content">
            <div className="card-icon">
              <i className="fa fa-chart-pie" />
            </div>
            <div className="card-details">
              <h3>Platform Stats</h3>
              <p>👨‍🏫 {stats.teacherCount || 0} Teachers</p>
              <p>👑 {stats.adminCount || 0} Admins</p>
              <p>👨‍👩‍👧 {stats.parentCount || 0} Parents</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Students */}
      <div className="students-section">
        <h2>👥 Recent Students</h2>
        <div className="students-grid">
          {recentStudents.length > 0 ? (
            recentStudents.map((student, index) => (
              <div key={student.id} className="student-card">
                <div className="student-avatar">
                  <i className="fa fa-user-graduate"></i>
                </div>
                <div className="student-details">
                  <h4>{student.name} {student.surname}</h4>
                  <p>{student.grade ? `Grade ${student.grade}` : 'Student'}</p>
                  <div className="student-progress">
                    <span>Progress: {student.progress || 0}%</span>
                  </div>
                </div>
                <button 
                  className="message-btn"
                  onClick={() => navigate('communication', { userId: student.id })}
                >
                  <i className="fa fa-envelope"></i>
                </button>
              </div>
            ))
          ) : (
            <div className="no-students">
              <p>No students found in your classes yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Admin Dashboard Components
const AdminHome = ({ stats, userData, navigate }) => {
  const [recentUsers, setRecentUsers] = useState([]);
  const [systemHealth, setSystemHealth] = useState('Healthy');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  useEffect(() => {
    // Fetch recent users
    const fetchRecentUsers = async () => {
      try {
        const usersRef = ref(db, 'users');
        const snapshot = await get(usersRef);
        
        if (snapshot.exists()) {
          const users = snapshot.val();
          const recentUsersList = Object.entries(users)
            .map(([id, user]) => ({ id, ...user }))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5); // Get 5 most recent users
          
          setRecentUsers(recentUsersList);
        }
      } catch (error) {
        console.error('Error fetching recent users:', error);
      }
    };

    fetchRecentUsers();
  }, []);

  const viewUserProfile = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
    window.showToast(`Viewing ${user.name}'s profile`, 'info');
  };

  const editUser = (user) => {
    window.showToast(`Editing ${user.name}...`, 'info');
    // You can implement edit functionality here
    // For now, just navigate to profile page
    navigate('profile', { userId: user.id });
  };

  // In AdminHome component, after editUser function:

const approveUser = async (userId, userName) => {
  try {
    if (!userId || !selectedUser) {
      window.showToast('❌ Invalid user data', 'error');
      return;
    }
    
    window.showToast(`Approving ${userName}...`, 'info');
    
    // Get the user reference
    const userRef = ref(db, `users/${userId}`);
    
    // First, get the current user data to preserve all fields
    const userSnapshot = await get(userRef);
    
    if (!userSnapshot.exists()) {
      window.showToast('❌ User not found in database', 'error');
      return;
    }
    
    const currentUserData = userSnapshot.val();
    
    // Prepare updated data - keep all existing fields, just update status
    const updatedUserData = {
      ...currentUserData,
      status: 'active',
      approvedAt: new Date().toISOString(),
      approvedBy: userData?.uid || 'admin',
      updatedAt: new Date().toISOString()
    };
    
    // Save to Firebase
    await set(userRef, updatedUserData);
    
    window.showToast(`✅ ${userName} approved successfully!`, 'success');
    
    // Update the selected user in state
    setSelectedUser(updatedUserData);
    
    // Update the user in the recentUsers list
    setRecentUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId 
          ? { ...user, status: 'active' } 
          : user
      )
    );
    
  } catch (error) {
    console.error('Error approving user:', error);
    console.error('Error details:', error.message, error.code);
    window.showToast(`❌ Failed to approve user: ${error.message}`, 'error');
  }
};

  const UserProfileModal = () => {
    if (!selectedUser) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>👤 User Profile</h2>
            <button className="close-btn" onClick={() => setShowUserModal(false)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="user-profile-header">
              <div className="user-avatar-large">
                <i className="fa fa-user-circle"></i>
              </div>
              <div className="user-info">
                <h3>{selectedUser.name} {selectedUser.surname}</h3>
                <p className="user-email">{selectedUser.email}</p>
                <span className={`role-badge badge-${selectedUser.role}`}>
                  {selectedUser.role}
                </span>
              </div>
            </div>
            
            <div className="user-details-grid">
              <div className="detail-item">
                <label>Phone:</label>
                <span>{selectedUser.cell || 'Not provided'}</span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span className={`status-badge ${selectedUser.status === 'active' ? 'active' : 'pending'}`}>
                  {selectedUser.status || 'pending'}
                </span>
              </div>
              <div className="detail-item">
                <label>Registered:</label>
                <span>{new Date(selectedUser.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="detail-item">
                <label>Last Active:</label>
                <span>{new Date(selectedUser.updatedAt || selectedUser.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            
            {selectedUser.role === 'learner' && (
              <div className="learner-details">
                <h4>📚 Learner Details</h4>
                <div className="detail-item">
                  <label>Grade:</label>
                  <span>{selectedUser.grade || 'Not specified'}</span>
                </div>
                <div className="detail-item">
                  <label>College:</label>
                  <span>{selectedUser.collegeName || 'Not specified'}</span>
                </div>
                <div className="detail-item">
                  <label>Course:</label>
                  <span>{selectedUser.courseName || 'Not specified'}</span>
                </div>
              </div>
            )}
            
            {selectedUser.role === 'teacher' && (
              <div className="teacher-details">
                <h4>👨‍🏫 Teacher Details</h4>
                <div className="detail-item">
                  <label>Subjects:</label>
                  <span>{selectedUser.subjects?.join(', ') || 'Not specified'}</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="modal-footer">
  <button className="btn-secondary" onClick={() => setShowUserModal(false)}>
    Close
  </button>
  
  {/* Add this Approve button - only show if user is pending */}
  {selectedUser.status === 'pending' && (
    <button 
      className="btn-success" 
      onClick={() => approveUser(selectedUser.id, selectedUser.name)}
    >
      <i className="fa fa-check"></i> Approve User
    </button>
  )}
  
  <button className="btn-primary" onClick={() => editUser(selectedUser)}>
    <i className="fa fa-edit"></i> Edit User
  </button>
</div>
        </div>
      </div>
    );
  };

  return (
    <div className="admin-dashboard">
      <div className="welcome-banner">
        <h1>Welcome, Administrator! 🛡️</h1>
        <p>Manage the entire platform</p>
        <p style={{fontSize: '14px', color: '#666'}}>
          Real-time stats from Firebase
        </p>
      </div>
      
      <div className="stats-overview">
        <h2>📊 Platform Statistics</h2>
        <div className="cards-section">
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-users" />
              </div>
              <div className="card-details">
                <h3>Total Users</h3>
                <p className="stat-value">{stats.totalUsers}</p>
                <small>Real count from Firebase</small>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-user-shield" />
              </div>
              <div className="card-details">
                <h3>Admins</h3>
                <p className="stat-value">{stats.adminCount || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-chalkboard-teacher" />
              </div>
              <div className="card-details">
                <h3>Teachers</h3>
                <p className="stat-value">{stats.teacherCount || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-content">
              <div className="card-icon">
                <i className="fa fa-graduation-cap" />
              </div>
              <div className="card-details">
                <h3>Learners</h3>
                <p className="stat-value">{stats.learnerCount || 0}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Management */}
      <div className="management-section">
        <h2>⚙️ Platform Management</h2>
        <div className="management-grid">
          <div className="management-card" onClick={() => navigate('admin_colleges')}>
            <div className="management-icon">
              <i className="fa fa-university"></i>
            </div>
            <h3>Colleges</h3>
            <p>Manage colleges and schools</p>
          </div>
          
          <div className="management-card" onClick={() => navigate('admin_content')}>
            <div className="management-icon">
              <i className="fa fa-file-alt"></i>
            </div>
            <h3>Content</h3>
            <p>Manage all learning materials</p>
          </div>
          
          <div className="management-card" onClick={() => navigate('admin_classes')}>
            <div className="management-icon">
              <i className="fa fa-chalkboard"></i>
            </div>
            <h3>Classes</h3>
            <p>Manage classes and schedules</p>
          </div>
          
          <div className="management-card" onClick={() => navigate('settings')}>
            <div className="management-icon">
              <i className="fa fa-cogs"></i>
            </div>
            <h3>Settings</h3>
            <p>Configure platform settings</p>
          </div>
        </div>
      </div>

      {/* Recent Users Table */}
      <div className="recent-users">
        <h2>🆕 Recent User Registrations</h2>
        <div className="users-table">
          <div className="table-header">
            <div>Name</div>
            <div>Email</div>
            <div>Role</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          {recentUsers.map(user => (
            <div key={user.id} className="table-row">
              <div>
                <div className="user-name">
                  <i className="fa fa-user"></i>
                  {user.name} {user.surname}
                </div>
              </div>
              <div className="user-email-cell">{user.email}</div>
              <div><span className={`role-badge badge-${user.role}`}>{user.role}</span></div>
              <div>
                <span className={`status-badge ${user.status === 'active' ? 'active' : 'pending'}`}>
                  {user.status || 'pending'}
                </span>
              </div>
              <div className="action-buttons">
                <button 
                  className="action-btn view-btn"
                  onClick={() => viewUserProfile(user)}
                  title="View Profile"
                >
                  <i className="fa fa-eye"></i>
                </button>
                <button 
                  className="action-btn edit-btn"
                  onClick={() => editUser(user)}
                  title="Edit User"
                >
                  <i className="fa fa-edit"></i>
                </button>
                <button 
                  className="action-btn message-btn"
                  onClick={() => navigate('communication', { userId: user.id })}
                  title="Send Message"
                >
                  <i className="fa fa-envelope"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User Profile Modal */}
      {showUserModal && <UserProfileModal />}
    </div>
  );
};

// ==================== HELPER FUNCTIONS ====================

const fetchLearnerStats = async (userId) => {
  try {
    console.log("🔄 Fetching learner stats for:", userId);
    
    // Get learner's data
    const learnerRef = ref(db, `users/${userId}`);
    const learnerSnapshot = await get(learnerRef);
    
    let activeClasses = 0;
    let assignmentsDue = 0;
    let overallProgress = 0;
    
    if (learnerSnapshot.exists()) {
      const learnerData = learnerSnapshot.val();
      
      // If learner has classes data
      if (learnerData.enrolledClasses) {
        activeClasses = Object.keys(learnerData.enrolledClasses).length;
      }
      
      // Demo values
      assignmentsDue = Math.floor(Math.random() * 5);
      overallProgress = Math.floor(Math.random() * 40) + 60; // 60-100%
    }
    
    return {
      activeClasses,
      assignmentsDue,
      overallProgress,
      attendanceRate: 95,
      recentActivity: []
    };
  } catch (error) {
    console.error("❌ Error fetching learner stats:", error);
    return {
      activeClasses: 0,
      assignmentsDue: 0,
      overallProgress: 0,
      attendanceRate: 0,
      recentActivity: []
    };
  }
};

const fetchTeacherStats = async (userId) => {
  try {
    console.log("🔄 Fetching teacher stats...");
    
    const usersRef = ref(db, 'users');
    const snapshot = await get(usersRef);
    
    let totalStudents = 0;
    
    if (snapshot.exists()) {
      const users = snapshot.val();
      Object.values(users).forEach(user => {
        if (user.role === 'learner') totalStudents++;
      });
    }
    
    // Demo data
    const activeClasses = Math.floor(Math.random() * 3) + 2; // 2-4 classes
    const assignmentsToGrade = Math.floor(Math.random() * 10) + 1; // 1-10 assignments
    const averageGrade = Math.floor(Math.random() * 20) + 70; // 70-90%
    
    return {
      activeClasses,
      totalStudents,
      assignmentsToGrade,
      averageGrade,
      recentActivity: []
    };
    
  } catch (error) {
    console.error("❌ Error fetching teacher stats:", error);
    return {
      activeClasses: 0,
      totalStudents: 0,
      assignmentsToGrade: 0,
      averageGrade: 0,
      recentActivity: []
    };
  }
};

const fetchAdminStats = async () => {
  try {
    console.log("🔄 Fetching REAL admin stats...");
    
    const usersRef = ref(db, 'users');
    const snapshot = await get(usersRef);
    
    let totalUsers = 0;
    let adminCount = 0;
    let teacherCount = 0;
    let learnerCount = 0;
    let parentCount = 0;
    
    if (snapshot.exists()) {
      const users = snapshot.val();
      totalUsers = Object.keys(users).length;
      
      Object.values(users).forEach(user => {
        switch (user.role) {
          case 'admin': adminCount++; break;
          case 'teacher': teacherCount++; break;
          case 'learner': learnerCount++; break;
          case 'parent': parentCount++; break;
        }
      });
      
      console.log("📊 REAL STATS:", {
        totalUsers,
        adminCount,
        teacherCount,
        learnerCount,
        parentCount
      });
    }
    
    return {
      totalUsers,
      adminCount,
      teacherCount,
      learnerCount,
      parentCount,
      activeSchools: Math.floor(Math.random() * 10) + 5,
      pendingRequests: Math.floor(Math.random() * 15) + 1,
      platformActivity: 'High'
    };
  } catch (error) {
    console.error("❌ Error fetching admin stats:", error);
    return { 
      totalUsers: 'Error', 
      adminCount: 0,
      teacherCount: 0,
      learnerCount: 0,
      parentCount: 0,
      activeSchools: 0, 
      pendingRequests: 0, 
      platformActivity: 'Error' 
    };
  }
};

const fetchParentStats = async (userId) => {
  try {
    console.log("🔄 Fetching parent stats for:", userId);
    
    // Demo data
    const childrenEnrolled = Math.floor(Math.random() * 3) + 1; // 1-3 children
    const averagePerformance = Math.floor(Math.random() * 30) + 65; // 65-95%
    const upcomingMeetings = Math.floor(Math.random() * 4); // 0-3 meetings
    const attendanceRate = Math.floor(Math.random() * 10) + 90; // 90-100%
    
    return {
      childrenEnrolled,
      averagePerformance,
      upcomingMeetings,
      attendanceRate,
      recentActivity: []
    };
  } catch (error) {
    console.error("❌ Error fetching parent stats:", error);
    return {
      childrenEnrolled: 0,
      averagePerformance: 0,
      upcomingMeetings: 0,
      attendanceRate: 0,
      recentActivity: []
    };
  }
};

// ==================== MAIN DASHBOARD COMPONENT ====================
const Dashboard = ({ navigate, params }) => {
  console.log("🚀 Dashboard component RENDERED");
  console.log("📦 Received params:", params);
  
  const { role, showWelcome, uid, userData: paramData } = params || {};
  const [userData, setUserData] = useState(null);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [welcomeShown, setWelcomeShown] = useState(false);

  // Show welcome toast on first load
  useEffect(() => {
    if (showWelcome && !welcomeShown && userData) {
      const welcomeMessages = {
        'learner': `🎉 Welcome to your dashboard, ${userData.name || 'Learner'}! Start your learning journey.`,
        'teacher': `👨‍🏫 Welcome back, ${userData.name || 'Teacher'}! Ready to inspire some minds?`,
        'admin': `🛡️ Welcome, Administrator! The platform is under your command.`,
        'parent': `👪 Welcome, Parent! Track your child's progress here.`
      };
      
      const message = welcomeMessages[role] || `Welcome to your dashboard!`;
      window.showToast(message, 'success');
      setWelcomeShown(true);
    }
  }, [showWelcome, userData, welcomeShown, role]);

  // Fetch user data and stats
  useEffect(() => {
    console.log("🎯 useEffect FIRED! Role:", role);
    
    const fetchData = async () => {
      const currentUser = auth.currentUser;
      
      if (!currentUser) {
        console.log("⚠️ No authenticated user found");
        window.showToast("Please login to access dashboard", "warning");
        setTimeout(() => {
          if (navigate) navigate('login');
        }, 2000);
        setLoading(false);
        return;
      }

      if (!role) {
        console.log("⚠️ No role provided, attempting to detect...");
        window.showToast("Detecting your role...", "info");
      }
      
      try {
        // 1. Fetch current user's data
        const userRef = ref(db, `users/${currentUser.uid}`);
        const userSnapshot = await get(userRef);
        
        if (userSnapshot.exists()) {
          const userDataFromDB = userSnapshot.val();
          console.log("✅ User data found:", userDataFromDB);
          setUserData(userDataFromDB);
          
          // If no role provided, use the one from database
          const detectedRole = role || userDataFromDB.role || 'learner';
          
          // Show role detected toast if role was missing
          if (!role) {
            window.showToast(`Role detected: ${detectedRole}`, "success");
            
            // Update with detected role
            if (navigate && role !== detectedRole) {
              navigate('dashboard', { 
                role: detectedRole,
                uid: currentUser.uid,
                userData: userDataFromDB
              });
              return; // Exit early, will re-render with new role
            }
          }
          
          // 2. Fetch role-specific stats
          console.log(`🔄 Fetching stats for role: ${detectedRole}`);
          let userStats = {};
          
          switch (detectedRole) {
            case 'learner':
              userStats = await fetchLearnerStats(currentUser.uid);
              break;
            case 'teacher':
              userStats = await fetchTeacherStats(currentUser.uid);
              break;
            case 'admin':
              userStats = await fetchAdminStats();
              break;
            case 'parent':
              userStats = await fetchParentStats(currentUser.uid);
              break;
            default:
              userStats = {};
          }
          
          console.log("📈 Stats fetched:", userStats);
          setStats(userStats);
          
          // Show dashboard loaded toast
          window.showToast('✅ Dashboard loaded successfully!', 'success');
          
        } else {
          console.log("❌ No user data found in database");
          window.showToast("User profile not found. Please contact support.", "error");
        }
      } catch (error) {
        console.error("❌ Error fetching dashboard data:", error);
        window.showToast('⚠️ Error loading dashboard data', 'error');
      } finally {
        setLoading(false);
        console.log("🏁 Data fetch completed");
      }
    };

    fetchData();
  }, [role, navigate]);

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-dashboard">
          <div className="spinner-large"></div>
          <h2>Loading your dashboard...</h2>
          <p>Fetching your personalized data</p>
        </div>
        <Footer />
      </div>
    );
  }

  // Show unauthorized message if no role
  if (!role) {
    return (
      <div className="dashboard">
        <div className="role-section unauthorized">
          <div className="unauthorized-content">
            <div className="unauthorized-icon">
              <i className="fa fa-lock"></i>
            </div>
            <h1>🔒 Access Required</h1>
            <p>You need to be logged in with a valid role to access the dashboard.</p>
            <div className="unauthorized-actions">
              <button 
                onClick={() => navigate('login')} 
                className="btn-primary"
              >
                <i className="fa fa-sign-in-alt"></i> Go to Login
              </button>
              <button 
                onClick={() => navigate('home')} 
                className="btn-secondary"
              >
                <i className="fa fa-home"></i> Back to Home
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Role-Specific Dashboard */}
      <div className="role-section">
        {role === 'learner' && <LearnerHome stats={stats} userData={userData} />}
        {role === 'parent' && <ParentHome stats={stats} userData={userData} />}
        {role === 'teacher' && <TeacherHome stats={stats} userData={userData} navigate={navigate} />}
        {role === 'admin' && <AdminHome stats={stats} userData={userData} navigate={navigate} />}
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;