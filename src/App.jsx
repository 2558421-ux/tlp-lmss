import React, { useState } from 'react';
import { useEffect } from 'react';
import { auth } from './firebaseConfig';
import { db, ref, get } from './firebaseConfig';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Classes from './pages/Classes';
import TeacherList from './pages/TeacherList';
import StudentList from './pages/StudentList';
import Books from './pages/BooksPage';
import Communication from './pages/Communication';
import Events from './pages/Events';
import Subjects from './pages/Subjects';
import TeachersCourse from './pages/TeachersCourse';
import SchoolLocation from './pages/SchoolLocation';
import CommunityTraining from './pages/CommunityTraining';
import Store from './pages/Store';
import InfoCentre from './pages/InfoCentre';
import MatricVerification from './pages/MetricVerification';
import Tools from './pages/Tools';
import Vrar from './pages/Vrar';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Tvet from './pages/Tvet';
import Settings from './pages/Settings';
import GmeetTimetable from './pages/GmeetTimetable';
import './App.css';
import LiveClasses from './pages/LiveClasses';
import Admission from './pages/Admission'; // Your existing admission page
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Drawings from './pages/Drawings';
import Profile from './pages/Profile';
import AdminClasses from './pages/AdminClasses';
import AdminContent from './pages/AdminContent';
import LearnerContent from './pages/LearnerContent';
import AdminColleges from './pages/AdminColleges';
import AdminCentres from './pages/AdminCentres';
import AdminCourses from './pages/AdminCourses';
import AdminSubjects from './pages/AdminSubjects';

// Initialize toast system
if (!window.showToast) {
  window.showToast = (message, type = 'info') => {
    console.log(`[TOAST ${type.toUpperCase()}]: ${message}`);
    // Simple console log for now
  };
}

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [authState, setAuthState] = useState({
    user: null,
    role: null,
    loading: true,
  });

  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState({});

  // FIXED: handleLogin function
  const handleLogin = (userData) => {
    console.log("✅ App.jsx handleLogin called with:", userData);
    
    if (userData && userData.uid) {
      // Show success toast
      if (window.showToast) {
        window.showToast(`Welcome back, ${userData.name || userData.email}!`, 'success');
      }
      
      setAuthState({
        user: userData,
        role: userData.role || 'learner',
        loading: false,
      });
      
      // Auto-redirect to dashboard
      setTimeout(() => {
        navigateTo('dashboard', { 
          role: userData.role,
          uid: userData.uid,
          showWelcome: true 
        });
      }, 1000);
    } else {
      console.error("❌ Invalid user data in handleLogin");
      window.showToast("Login failed. Please try again.", "error");
    }
  };

  // FIXED: Firebase auth listener - SIMPLIFIED VERSION
  useEffect(() => {
    console.log("🔐 Setting up Firebase auth listener...");
    
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      console.log("🔥 Firebase auth state changed:", firebaseUser?.uid);
      
      if (firebaseUser) {
        try {
          // Fetch user data including role from database
          const userRef = ref(db, `users/${firebaseUser.uid}`);
          const snapshot = await get(userRef);
          
          if (snapshot.exists()) {
            const userData = snapshot.val();
            const role = userData.role || 'learner';
            
            console.log("📊 User role from database:", role);
            
            const userWithData = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              ...userData,
              role: role
            };
            
            setAuthState({
              user: userWithData,
              role: role,
              loading: false,
            });
            
          } else {
            console.log("❌ No user data found in database for:", firebaseUser.uid);
            setAuthState({ user: null, role: null, loading: false });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setAuthState({ user: null, role: null, loading: false });
        }
      } else {
        console.log("🔥 No Firebase user, setting auth to null");
        setAuthState({ user: null, role: null, loading: false });
      }
    });

    return () => unsubscribe();
  }, []); // Removed currentPage dependency

  const _toggleTheme = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('darkMode', !darkMode);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileSidebar = () => {
    setMobileSidebarOpen(!mobileSidebarOpen);
  };

  // Updated protectPage function
  const protectPage = (component, allowedRoles) => {
    if (authState.loading) {
      return (
        <div className="loading-page">
          <div className="spinner"></div>
          <p>Loading page...</p>
        </div>
      );
    }
    
    if (!authState.user || !allowedRoles.includes(authState.role)) {
      return (
        <div className="unauthorized-page">
          <div className="unauthorized-content">
            <h2>🔒 Access Restricted</h2>
            <p>You need <strong>{allowedRoles.join(' or ')}</strong> privileges to access this page.</p>
            <p>Your current role: <span className="current-role">{authState.role || 'Guest'}</span></p>
            <div className="unauthorized-actions">
              <button onClick={() => navigateTo('dashboard')} className="btn-primary">
                Go to Dashboard
              </button>
              <button onClick={() => navigateTo('home')} className="btn-secondary">
                Back to Home
              </button>
            </div>
          </div>
        </div>
      );
    }
    return component;
  };

  const navigateTo = (page, params = {}) => {
    console.log(`📍 Navigating to: ${page}`, params);
    setCurrentPage(page);
    setPageParams(params);
    setMobileSidebarOpen(false);
  };

  const renderPage = () => {
    console.log(`📱 Rendering page: ${currentPage}`, { 
      role: authState.role,
      isAuthenticated: !!authState.user,
      user: authState.user 
    });
    
    // Handle public pages that don't require authentication
    const publicPages = ['home', 'login', 'admission', 'policy', 'terms'];
    
    // If trying to access protected page without auth, redirect to login
    if (!publicPages.includes(currentPage) && !authState.user && !authState.loading) {
      console.log("🛡️ Redirecting to login (protected page without auth)");
      setTimeout(() => navigateTo('login'), 100);
      return (
        <div className="loading-page">
          <div className="spinner"></div>
          <p>Redirecting to login...</p>
        </div>
      );
    }
    
    switch (currentPage) {
      case 'home':
        return <Home navigate={navigateTo} />;
      case 'admission': // This is your existing signup page
        return <Admission navigate={navigateTo} />;
      case 'admin_classes':
        return protectPage(<AdminClasses navigate={navigateTo} />, ["admin"]);
      case 'admin_content':
        return protectPage(<AdminContent navigate={navigateTo} />, ["admin"]);
      case 'dashboard':
        console.log("📱 Dashboard params:", pageParams);
        
        // Determine role and uid
        let dashboardRole = pageParams.role || authState.role;
        let dashboardUid = pageParams.uid || authState.user?.uid;
        
        // If still no role/uid, show login
        if (!dashboardRole || !dashboardUid) {
          console.log("⚠️ Missing role/uid for dashboard");
          setTimeout(() => navigateTo('login'), 100);
          return (
            <div className="loading-page">
              <div className="spinner"></div>
              <p>Please login to access dashboard...</p>
            </div>
          );
        }
        
        return protectPage(
          <Dashboard 
            navigate={navigateTo} 
            params={{ 
              role: dashboardRole, 
              uid: dashboardUid,
              showWelcome: pageParams.showWelcome || false,
              userData: pageParams.userData || authState.user
            }} 
          />, 
          ["admin", "teacher", "learner", "parent"]
        );
      case 'admin_colleges':
        return protectPage(<AdminColleges navigate={navigateTo} />, ["admin"]);
      case 'admin_centres':
        return protectPage(<AdminCentres navigate={navigateTo} />, ["admin"]);
      case 'admin_courses':
        return protectPage(<AdminCourses navigate={navigateTo} />, ["admin"]);
      case 'admin_subjects':
        return protectPage(<AdminSubjects navigate={navigateTo} />, ["admin"]);
      case 'learner_content':
        return protectPage(<LearnerContent navigate={navigateTo} />, ["learner", "teacher", "admin", "parent"]);
      case 'drawing':
        return <Drawings navigate={navigateTo} />;
      case 'books':
        return protectPage(<Books navigate={navigateTo} />, ["learner", "teacher", "admin", "parent"]);
      case 'communication':
        return protectPage(<Communication navigate={navigateTo} />, ["learner", "teacher", "admin", "parent"]);
      case 'events':
        return <Events navigate={navigateTo} />;
      case 'subjects':
        return <Subjects navigate={navigateTo} params={pageParams} />;
      case 'info_centre':
        return <InfoCentre navigate={navigateTo} />;
      case 'school_locator':
        return <SchoolLocation navigate={navigateTo} />;
      case 'store':
        return <Store navigate={navigateTo} />;
      case 'tools':
        return <Tools navigate={navigateTo} />;
      case 'tvet':
        return <Tvet navigate={navigateTo} />;
      case 'classes':
        return <Classes navigate={navigateTo} />;
      case 'settings':
        return protectPage(<Settings navigate={navigateTo} />, ["admin", "teacher", "learner", "parent"]);
      case 'gmeet':
        return <GmeetTimetable navigate={navigateTo} />;
      case 'admin/gmeet/timetable':
        return protectPage(<LiveClasses navigate={navigateTo} />, ["admin", "teacher"]);
      case 'vr':
        return <Vrar navigate={navigateTo} />;
      case 'teachers_courses':
        return <TeachersCourse navigate={navigateTo} />;
      case 'community_training':
        return <CommunityTraining navigate={navigateTo} />;
      case 'student_list':
        return protectPage(<StudentList navigate={navigateTo} />, ["admin", "teacher"]);
      case 'teachers_list':
        return protectPage(<TeacherList navigate={navigateTo} />, ["admin"]);
      case 'matric':
        return <MatricVerification navigate={navigateTo} />;
      case 'policy':
        return <PrivacyPolicy navigate={navigateTo} />;
      case 'terms':
        return <TermsOfService navigate={navigateTo} />;  
      case 'login':
        return <Login navigate={navigateTo} onLogin={handleLogin} />;
      case 'profile':
        return protectPage(<Profile navigate={navigateTo} />, ["admin", "teacher", "learner", "parent"]); 
      default:
        return <Home navigate={navigateTo} />;
    }
  };

  if (authState.loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <h2>Loading...</h2>
        <p>Please wait while we prepare your experience</p>
      </div>
    );
  }

  const handleLogout = async () => {
    console.log("👋 Logging out...");
    try {
      await auth.signOut();
      window.showToast("Logged out successfully", "info");
      setAuthState({ user: null, role: null, loading: false });
      navigateTo('login');
    } catch (error) {
      console.error("Logout error:", error);
      window.showToast("Logout failed", "error");
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Header 
        toggleSidebar={toggleMobileSidebar} 
        navigate={navigateTo}
        isSidebarCollapsed={sidebarCollapsed}
        onLogout={handleLogout}
        userRole={authState.role}
        userName={authState.user?.name}
        isAuthenticated={!!authState.user}
      />
        
      <div className="app-content">
        {authState.user && (
          <Sidebar 
            collapsed={sidebarCollapsed} 
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
            navigate={navigateTo}
            currentPage={currentPage}
            toggleCollapse={toggleSidebar}
            userRole={authState.role}
            userData={authState.user}
          />
        )}
        <div className='vert'>
          <div className="main-content">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;