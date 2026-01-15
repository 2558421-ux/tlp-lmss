import React, { useState, useEffect } from 'react'; // ← ADD useEffect here
import govtLogo from '../assets/img/govt_ico.jpg';
import tlpLogo from '../assets/img/tlp_logo.jpg';
import profile from '../assets/img/profile_three.png';
import './Header.css';
import { FaDrawPolygon } from 'react-icons/fa';
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { db, ref, onValue } from "../firebaseConfig";



// Update function signature to receive onLogout
const Header = ({ navigate, toggleSidebar, onLogout }) => {
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [userData, setUserData] = useState(null); // ← ADD THIS
  const [loading, setLoading] = useState(true); // ← ADD THIS
  useEffect(() => {
  const fetchUserData = async () => {
    const currentUser = auth.currentUser;
    
    if (currentUser) {
      const userRef = ref(db, `users/${currentUser.uid}`);
      
      onValue(userRef, (snapshot) => {
        const data = snapshot.val();
        setUserData(data);
        setLoading(false);
      }, { onlyOnce: true });
    } else {
      setLoading(false);
    }
  };

  fetchUserData();
}, []);
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleLogoClick = () => {
    navigate('dashboard');
  };

  const handleProfileClick = () => {
    setProfileOpen(!isProfileOpen);
  };

  const handleNavigation = () => {
    setProfileOpen(false);
    navigate('profile');
  };

  

  // Updated logout function
  const handleLogout = async () => {
    try {
      // Sign out from Firebase
      await signOut(auth);
      
      // Call the parent App.jsx logout function
      if (onLogout) {
        onLogout();
      }
      
      console.log('User logged out successfully');
      setProfileOpen(false);
      
      // Note: Navigation is now handled by onLogout()
    } catch (error) {
      console.error('Logout error:', error);
      alert('Failed to log out: ' + error.message);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords don't match!");
      return;
    }
    console.log('Password change submitted:', passwordData);
    setShowPasswordDialog(false);
    setPasswordData({
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  return (
    <section className="admin-header">
      {/* Sidebar Toggle */}
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        <i className="fas fa-bars"></i>
      </button>

      {/* Logo Section */}
      <div className="header-logo" onClick={handleLogoClick}>
        <div className="logo-link">
          <img src={govtLogo} alt="Smart School" className="logo-img" />
          <span className="logo-text">
            <marquee behavior="scroll" direction="left" scrollamount="3">
              TLP APP
            </marquee>
          </span>
          <img src={tlpLogo} alt="Smart School" className="logo-img" />
        </div>
      </div>

      {/* Search Bar */}
      <div className="header-search">
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn">
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>

      {/* Right Side Icons */}
      <div className="header-icons">
        
        
        <div className="user-profile-container">
          <div className="user-profile" onClick={handleProfileClick}>
  <img src={profile} alt="User" className="user-avatar" />
  {loading ? (
    <span className="user-name">Loading...</span>
  ) : userData ? (
    <div className="user-info">
      <span className="user-name">{userData.name || userData.email}</span>
      <span className="user-role">{userData.role}</span>
    </div>
  ) : (
    <span className="user-name">Guest</span>
  )}
  <i className={`fas fa-angle-down ${isProfileOpen ? 'rotate' : ''}`}></i>
</div>
          
          {isProfileOpen && (
            <div className="profile-dropdown">
              <button onClick={handleNavigation}>
                <i className="fas fa-user"></i> Profile
              </button>
              <button onClick={() => setShowPasswordDialog(true)}>
                <i className="fas fa-key"></i> Change Password
              </button>
              <button onClick={handleLogout}>
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Password Change Dialog */}
      {showPasswordDialog && (
        <div className="password-dialog-overlay">
          <div className="password-dialog">
            <h3>Change Password</h3>
            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <label>Old Password</label>
                <input
                  type="password"
                  name="oldPassword"
                  value={passwordData.oldPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              <div className="dialog-buttons">
                <button type="submit" className="btn-submit">Submit</button>
                <button 
                  type="button" 
                  className="btn-cancel"
                  onClick={() => setShowPasswordDialog(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Header;   