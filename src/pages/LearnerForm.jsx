import React, { useState, useEffect } from "react";
import { 
  db, ref, set, 
  createUserWithEmailAndPassword, 
  auth,
  onValue,
  
} from "../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";

const LearnerForm = ({ navigate }) => {
  const [colleges, setColleges] = useState([]);
  const [centres, setCentres] = useState([]);
  const [courses, setCourses] = useState([]);
  
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    cell: "",
    collegeId: "",
    centreId: "",
    courseId: "",
    grade: "",
    province: "",
    parentCell: "",
    email: "",
    password: "",
    agreePromotions: false,
    agreeInfoUsage: false,
  });

  const [loadingColleges, setLoadingColleges] = useState(true);
  const [loadingCentres, setLoadingCentres] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);

  // Initialize toast if available
  useEffect(() => {
    // Create a simple toast function if react-toastify is not available
    if (!window.showToast) {
      window.showToast = (message, type = 'info') => {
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
  }, []);

  // Fetch colleges - FIXED FOR YOUR STRUCTURE
  useEffect(() => {
    const collegesRef = ref(db, "colleges");
    const unsubscribe = onValue(collegesRef, (snapshot) => {
      if (snapshot.exists()) {
        const collegesData = snapshot.val();
        console.log("Colleges data from Firebase:", collegesData);
        
        // Convert Firebase object to array
        const collegesArray = Object.keys(collegesData).map(key => ({
          id: key, // Use Firebase auto-generated ID
          name: collegesData[key].name || "Unnamed College",
          location: collegesData[key].location || "",
          contactEmail: collegesData[key].contactEmail || "",
          contactPhone: collegesData[key].contactPhone || ""
        }));
        
        setColleges(collegesArray);
        console.log("Colleges loaded:", collegesArray);
      } else {
        console.log("No colleges found in Firebase");
        setColleges([]);
      }
      setLoadingColleges(false);
    }, (error) => {
      console.error("Error loading colleges:", error);
      window.showToast("Failed to load colleges. Please refresh the page.", "error");
      setLoadingColleges(false);
    });

    return () => unsubscribe();
  }, []);

  // Fetch centres - Check if you have centres data
  useEffect(() => {
    if (!formData.collegeId) {
      setCentres([]);
      setCourses([]);
      return;
    }

    setLoadingCentres(true);
    const centresRef = ref(db, "centres");
    const unsubscribe = onValue(centresRef, (snapshot) => {
      if (snapshot.exists()) {
        const centresData = snapshot.val();
        console.log("Centres data:", centresData);
        
        // Filter centres for selected college
        const centresArray = Object.keys(centresData)
          .filter(key => centresData[key].collegeId === formData.collegeId)
          .map(key => ({
            id: key,
            ...centresData[key]
          }));
        
        setCentres(centresArray);
      } else {
        // If no centres in database, create default ones
        const defaultCentres = [
          { id: "main_campus", name: "Main Campus", collegeId: formData.collegeId },
          { id: "evening_classes", name: "Evening Classes", collegeId: formData.collegeId }
        ];
        setCentres(defaultCentres);
      }
      setLoadingCentres(false);
    }, (error) => {
      console.error("Error loading centres:", error);
      window.showToast("Failed to load centres. Please try again.", "error");
      setLoadingCentres(false);
    });

    return () => unsubscribe();
  }, [formData.collegeId]);

  // Fetch courses - Check if you have courses data
  useEffect(() => {
    if (!formData.centreId) {
      setCourses([]);
      return;
    }

    setLoadingCourses(true);
    const coursesRef = ref(db, "courses");
    const unsubscribe = onValue(coursesRef, (snapshot) => {
      if (snapshot.exists()) {
        const coursesData = snapshot.val();
        console.log("Courses data:", coursesData);
        
        // Filter courses for selected centre
        const coursesArray = Object.keys(coursesData)
          .filter(key => coursesData[key].centreId === formData.centreId)
          .map(key => ({
            id: key,
            ...coursesData[key]
          }));
        
        setCourses(coursesArray);
      } else {
        // If no courses in database, create default ones
        const defaultCourses = [
          { id: "maths", name: "Mathematics", centreId: formData.centreId, collegeId: formData.collegeId },
          { id: "science", name: "Physical Science", centreId: formData.centreId, collegeId: formData.collegeId },
          { id: "english", name: "English", centreId: formData.centreId, collegeId: formData.collegeId },
          { id: "life_science", name: "Life Sciences", centreId: formData.centreId, collegeId: formData.collegeId }
        ];
        setCourses(defaultCourses);
      }
      setLoadingCourses(false);
    }, (error) => {
      console.error("Error loading courses:", error);
      window.showToast("Failed to load courses. Please try again.", "error");
      setLoadingCourses(false);
    });

    return () => unsubscribe();
  }, [formData.centreId]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Validation
  if (!formData.agreePromotions || !formData.agreeInfoUsage) {
    window.showToast("Please agree to the terms and conditions", "warning");
    return;
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    window.showToast("Please enter a valid email address", "warning");
    return;
  }
  
  // Validate password
  if (formData.password.length < 6) {
    window.showToast("Password must be at least 6 characters", "warning");
    return;
  }
  
  // Validate phone numbers
  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(formData.cell.replace(/\D/g, ''))) {
    window.showToast("Please enter a valid phone number", "warning");
    return;
  }
  
  if (!phoneRegex.test(formData.parentCell.replace(/\D/g, ''))) {
    window.showToast("Please enter a valid parent's phone number", "warning");
    return;
  }
  
  setIsSubmitting(true);
  
  try {
    console.log("Starting registration...");
    window.showToast("Creating your account...", "info");
    
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      formData.email,
      formData.password
    );

    const userId = userCredential.user.uid;
    console.log("User created in Auth:", userId);
    
    // Get selected college, centre, course details
    const selectedCollege = colleges.find(c => c.id === formData.collegeId);
    const selectedCentre = centres.find(c => c.id === formData.centreId);
    const selectedCourse = courses.find(c => c.id === formData.courseId);
    
    // Prepare user data
    const userData = {
      name: formData.name,
      surname: formData.surname,
      cell: formData.cell,
      email: formData.email,
      grade: formData.grade,
      province: formData.province,
      parentCell: formData.parentCell,
      agreePromotions: formData.agreePromotions,
      agreeInfoUsage: formData.agreeInfoUsage,
      
      // College/Centre/Course information
      collegeId: formData.collegeId,
      collegeName: selectedCollege?.name || "",
      centreId: formData.centreId,
      centreName: selectedCentre?.name || "",
      courseId: formData.courseId,
      courseName: selectedCourse?.name || "",
      
      // System fields
      uid: userId,
      role: "learner",
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      profileComplete: true
    };
    
    console.log("Saving user data:", userData);
    window.showToast("Saving your information...", "info");
    
    // Save to Realtime Database
    await set(ref(db, `users/${userId}`), userData);

    // ============================
    // ✅ SEND WELCOME EMAIL (NEW)
    // ============================
    try {
      await fetch('http://localhost:5000/api/send-welcome-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          name: formData.name,
          role: 'learner'
        })
      });
      console.log("📧 Welcome email sent");
    } catch (emailError) {
      console.error("⚠️ Email failed but registration continues:", emailError);
    }
    // ============================

    console.log("✅ Registration successful!");
    setRegistrationComplete(true);
    setShowSuccessMessage(true);
    
    // Show success message
    window.showToast(
      `✅ Registration successful! Welcome ${formData.name}!`, 
      "success"
    );
    
    // Auto-login the user
    setTimeout(async () => {
      try {
        window.showToast("Logging you in automatically...", "info");
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
        
        // Show welcome message
        setTimeout(() => {
          window.showToast(`🎉 Welcome to your learning journey, ${formData.name}!`, "success");
          
          // Redirect to dashboard after showing success
          setTimeout(() => {
            if (navigate) {
              navigate('dashboard', { 
                role: 'learner',
                uid: userId,
                showWelcome: true,
                userData: userData
              });
            } else {
              // Fallback: Show dashboard button
              window.showToast("Please navigate to dashboard from the sidebar", "info");
            }
          }, 2000);
          
        }, 1000);
        
      } catch (loginError) {
        console.error("Auto-login error:", loginError);
        window.showToast("Account created! Please login manually.", "info");
      }
    }, 2000);
    
    // Reset form after successful registration
    setTimeout(() => {
      setFormData({
        name: "",
        surname: "",
        cell: "",
        collegeId: "",
        centreId: "",
        courseId: "",
        grade: "",
        province: "",
        parentCell: "",
        email: "",
        password: "",
        agreePromotions: false,
        agreeInfoUsage: false,
      });
      setCentres([]);
      setCourses([]);
      setIsSubmitting(false);
    }, 3000);
    
  } catch (error) {
    console.error("❌ Registration error:", error);
    setIsSubmitting(false);
    
    // User-friendly error messages
    let errorMessage = "Registration failed. Please try again.";
    
    if (error.code === 'auth/email-already-in-use') {
      errorMessage = "This email is already registered. Please login or use a different email.";
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = "Please enter a valid email address.";
    } else if (error.code === 'auth/weak-password') {
      errorMessage = "Password should be at least 6 characters.";
    } else if (error.code === 'auth/network-request-failed') {
      errorMessage = "Network error. Please check your internet connection.";
    } else if (error.code === 'auth/operation-not-allowed') {
      errorMessage = "Email/password accounts are not enabled. Contact support.";
    } else {
      errorMessage = `Registration failed: ${error.message}`;
    }
    
    window.showToast(`❌ ${errorMessage}`, "error");
  }
};


  // Success message component
  const SuccessMessage = () => (
    <div className="success-message">
      <div className="success-icon">✅</div>
      <h3>Registration Successful!</h3>
      <p>Welcome, <strong>{formData.name}</strong>!</p>
      <p>Your account has been created and is pending approval.</p>
      <p>You will be redirected to your dashboard shortly...</p>
      <div className="success-details">
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>College:</strong> {colleges.find(c => c.id === formData.collegeId)?.name}</p>
        <p><strong>Course:</strong> {courses.find(c => c.id === formData.courseId)?.name}</p>
      </div>
      <div className="success-actions">
        <button 
          className="btn-primary"
          onClick={() => {
            if (navigate) {
              navigate('dashboard', { 
                role: 'learner',
                showWelcome: true
              });
            }
          }}
        >
          Go to Dashboard Now
        </button>
      </div>
    </div>
  );

  return (
    <div className="learner-registration-container">
      {showSuccessMessage && registrationComplete ? (
        <SuccessMessage />
      ) : (
        <form onSubmit={handleSubmit} className="learner-form">
          <div className="form-header">
            <h3>🎓 Learner Registration</h3>
            <p className="form-subtitle">Fill in your details to create your learning account</p>
          </div>
          
          {/* Personal Information */}
          <div className="form-section">
            <h4>👤 Personal Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">First Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your first name"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="surname">Last Name *</label>
                <input
                  type="text"
                  id="surname"
                  name="surname"
                  value={formData.surname}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cell">📱 Phone Number *</label>
              <input
                type="tel"
                id="cell"
                name="cell"
                value={formData.cell}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="parentCell">👨‍👩‍👧‍👦 Parent's Phone Number *</label>
              <input
                type="tel"
                id="parentCell"
                name="parentCell"
                value={formData.parentCell}
                onChange={handleInputChange}
                placeholder="Enter parent's phone number"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          {/* Educational Details */}
          <div className="form-section">
            <h4>📚 Educational Details</h4>
            
            <div className="form-group">
              <label htmlFor="collegeId">🏫 College/School *</label>
              <select
                id="collegeId"
                name="collegeId"
                value={formData.collegeId}
                onChange={handleInputChange}
                required
                disabled={loadingColleges || isSubmitting}
              >
                <option value="">Select your college/school</option>
                {colleges.map(college => (
                  <option key={college.id} value={college.id}>
                    {college.name} {college.location ? `(${college.location})` : ''}
                  </option>
                ))}
              </select>
              {loadingColleges && <div className="loading-indicator">Loading colleges...</div>}
              {!loadingColleges && colleges.length === 0 && (
                <div className="helper-text">No colleges available. Please contact administrator.</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="centreId">📍 Centre *</label>
              <select
                id="centreId"
                name="centreId"
                value={formData.centreId}
                onChange={handleInputChange}
                required
                disabled={!formData.collegeId || loadingCentres || isSubmitting}
              >
                <option value="">Select centre</option>
                {centres.map(centre => (
                  <option key={centre.id} value={centre.id}>
                    {centre.name}
                  </option>
                ))}
              </select>
              {loadingCentres && <div className="loading-indicator">Loading centres...</div>}
              {!formData.collegeId && <div className="helper-text">Please select a college first</div>}
            </div>

            <div className="form-group">
              <label htmlFor="courseId">📖 Course/Subject *</label>
              <select
                id="courseId"
                name="courseId"
                value={formData.courseId}
                onChange={handleInputChange}
                required
                disabled={!formData.centreId || loadingCourses || isSubmitting}
              >
                <option value="">Select course</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </select>
              {loadingCourses && <div className="loading-indicator">Loading courses...</div>}
              {!formData.centreId && <div className="helper-text">Please select a centre first</div>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="grade">📊 Grade *</label>
                <select
                  id="grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                >
                  <option value="">Select grade</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                  <option value="11">Grade 11</option>
                  <option value="12">Grade 12</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="province">🗺️ Province *</label>
                <select
                  id="province"
                  name="province"
                  value={formData.province}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                >
                  <option value="">Select province</option>
                  <option value="Gauteng">Gauteng</option>
                  <option value="Western Cape">Western Cape</option>
                  <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                  <option value="Eastern Cape">Eastern Cape</option>
                  <option value="Limpopo">Limpopo</option>
                  <option value="Mpumalanga">Mpumalanga</option>
                  <option value="North West">North West</option>
                  <option value="Free State">Free State</option>
                  <option value="Northern Cape">Northern Cape</option>
                </select>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="form-section">
            <h4>🔐 Account Details</h4>
            <div className="form-group">
              <label htmlFor="email">📧 Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
                disabled={isSubmitting}
              />
              <small className="helper-text">This will be your login username</small>
            </div>

            <div className="form-group">
              <label htmlFor="password">🔑 Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Create a password (min 6 characters)"
                required
                minLength="6"
                disabled={isSubmitting}
              />
              <small className="helper-text">At least 6 characters required</small>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="form-section">
            <h4>✅ Terms & Conditions</h4>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreePromotions"
                  checked={formData.agreePromotions}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                />
                <span>I agree to receive educational programs and promotions via email and SMS</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeInfoUsage"
                  checked={formData.agreeInfoUsage}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                />
                <span>I agree that my information will be used for educational purposes only</span>
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Registering...
              </>
            ) : (
              '🎓 Register as Learner'
            )}
          </button>
          
          <div className="form-footer">
            <p>Already have an account? <button 
              type="button" 
              className="text-link"
              onClick={() => navigate && navigate('login')}
            >
              Login here
            </button></p>
          </div>
        </form>
      )}

      {/* Add some CSS for the new components */}
      <style jsx="true">{`
        .learner-registration-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }
        
        .form-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .form-subtitle {
          color: #666;
          margin-top: 5px;
        }
        
        .form-section {
          background: #f9f9f9;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          border-left: 4px solid #4caf50;
        }
        
        .form-section h4 {
          margin-top: 0;
          color: #333;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .loading-indicator {
          color: #666;
          font-size: 14px;
          margin-top: 5px;
        }
        
        .helper-text {
          color: #666;
          font-size: 14px;
          margin-top: 5px;
        }
        
        .submit-btn {
          width: 100%;
          padding: 15px;
          background: linear-gradient(135deg, #4caf50, #2e7d32);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
        }
        
        .submit-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #43a047, #1b5e20);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
        }
        
        .submit-btn:disabled {
          background: #cccccc;
          cursor: not-allowed;
          opacity: 0.7;
        }
        
        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid #ffffff;
          border-top: 2px solid transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .success-message {
          text-align: center;
          padding: 40px 20px;
          background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
          border-radius: 12px;
          border: 2px solid #4caf50;
        }
        
        .success-icon {
          font-size: 60px;
          margin-bottom: 20px;
        }
        
        .success-details {
          background: white;
          padding: 15px;
          border-radius: 8px;
          margin: 20px 0;
          text-align: left;
        }
        
        .success-actions {
          margin-top: 30px;
        }
        
        .btn-primary {
          padding: 12px 30px;
          background: #2196f3;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          background: #0d8bf2;
          transform: translateY(-2px);
        }
        
        .form-footer {
          text-align: center;
          margin-top: 20px;
          color: #666;
        }
        
        .text-link {
          background: none;
          border: none;
          color: #2196f3;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }
        
        .text-link:hover {
          color: #0d8bf2;
        }
      `}</style>
    </div>
  );
};

export default LearnerForm;