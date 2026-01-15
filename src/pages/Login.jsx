import React, { useState } from 'react';
import './Login.css';
import appLogo from '../assets/img/tlp_logo.jpg';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { db, auth, ref, get } from '../firebaseConfig';

const Login = ({ navigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    console.log("🔐 Login form submitted for email:", email);

    try {
      // 1. Sign in with Firebase Auth
      console.log("🔄 Attempting Firebase sign in...");
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("✅ Firebase sign-in successful!");
      console.log("👤 User ID:", user.uid);
      console.log("📧 User email:", user.email);

      // 2. Fetch user data from Realtime Database using get()
      console.log("📡 Fetching user data from Firebase...");
      const userRef = ref(db, `users/${user.uid}`);
      const snapshot = await get(userRef);
      
      if (!snapshot.exists()) {
        console.error("❌ User data not found in database for ID:", user.uid);
        setError("User data not found in database. Please contact administrator.");
        setLoading(false);
        return;
      }

      const userData = snapshot.val();
      console.log("📊 RAW Firebase user data:", userData);
      
      if (!userData.role) {
        console.error("❌ Role not found in user data:", userData);
        setError("Role not found in user profile. Please contact administrator.");
        setLoading(false);
        return;
      }

      const role = userData.role;
      console.log("🎭 Role from database:", role);
      console.log("👤 Full user data:", userData);

      // 3. Update global auth state in App.jsx
      console.log("📞 Checking if onLogin exists...");
      console.log("onLogin function exists?", !!onLogin);
      
      if (onLogin) {
        console.log("✅ onLogin function exists, calling with role:", role);
        const userWithRole = {
          ...user,
          role: role,
          userData: userData
        };
        console.log("🚀 Passing to onLogin:", userWithRole);
        onLogin(userWithRole);
      } else {
        console.error("❌ onLogin is undefined! App.jsx not passing prop properly.");
        setError("Application error: Login handler not configured.");
        setLoading(false);
        return;
      }

      // 4. Redirect based on role
      console.log("📍 Redirecting based on role:", role);
      console.log("➡️ Navigating to dashboard with params:", { role: role, uid: user.uid });
      
      switch (role) {
        case 'learner':
          navigate('dashboard', { role: 'learner', uid: user.uid });
          break;
        case 'parent':
          navigate('dashboard', { role: 'parent', uid: user.uid });
          break;
        case 'teacher':
          navigate('dashboard', { role: 'teacher', uid: user.uid });
          break;
        case 'admin':
          navigate('dashboard', { role: 'admin', uid: user.uid });
          break;
        default:
          console.warn("⚠️ Unknown role:", role);
          setError(`Unknown role "${role}". Please contact administrator.`);
          setLoading(false);
          return;
      }
      
      console.log("🎉 Login flow completed successfully!");
      
    } catch (error) {
      console.error("❌ Login error:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
      
      // Handle specific Firebase errors
      if (error.code === 'auth/user-not-found') {
        setError('No account found with this email.');
      } else if (error.code === 'auth/wrong-password') {
        setError('Incorrect password.');
      } else if (error.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Try again later.');
      } else if (error.code === 'auth/network-request-failed') {
        setError('Network error. Please check your connection.');
      } else {
        setError(`Login failed: ${error.message}`);
      }
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo-container">
          <img src={appLogo} alt="TLP APP Logo" className="app-logo" />
          <h2>TLP APP</h2>
          <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
            Firebase Authentication
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              ❌ {error}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <div className="options-container">
            <div className="remember-me">
              <input
                type="checkbox"
                id="remember-me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={loading}
              />
              <label htmlFor="remember-me">Remember me</label>
            </div>

            <a href="#" className="forgot-password">
              Forgot password?
            </a>
          </div>

          <button 
            type="submit" 
            className="login-button" 
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>

          <div className="signup-link">
            Don't have an account?{' '}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                navigate('admission');
              }}
            >
              Sign up
            </a>
          </div>
        </form>

        <div className="glow-effect glow-effect-1"></div>
        <div className="glow-effect glow-effect-2"></div>
        <div className="glow-effect glow-effect-3"></div>
      </div>
    </div>
  );
};

export default Login;