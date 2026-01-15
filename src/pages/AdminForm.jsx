import React, { useState, useEffect } from "react";
import { 
  db, ref, set, 
  createUserWithEmailAndPassword, 
  auth,
  onValue
} from "../firebaseConfig";

const AdminForm = () => {
  const [colleges, setColleges] = useState([]);
  const [accessLevels, setAccessLevels] = useState([
    "super_admin",
    "college_admin", 
    "centre_admin",
    "course_admin",
    "data_admin"
  ]);
  
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    adminId: "",
    collegeId: "",
    accessLevel: "",
    department: "",
    phone: "",
    email: "",
    password: "",
    adminType: "",
    responsibilities: ""
  });

  useEffect(() => {
    const collegesRef = ref(db, "colleges");
    onValue(collegesRef, (snapshot) => {
      if (snapshot.exists()) {
        const collegesData = snapshot.val();
        const collegesArray = Object.keys(collegesData).map(key => ({
          id: key,
          ...collegesData[key]
        }));
        setColleges(collegesArray);
      }
    });
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Note: In production, admin registration should be restricted
    // This form might require a special invitation code or be admin-only
    
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const userId = userCredential.user.uid;
      
      const selectedCollege = colleges.find(c => c.id === formData.collegeId);
      
      await set(ref(db, `users/${userId}`), {
        ...formData,
        collegeName: selectedCollege?.name || "",
        role: "admin",
        status: "active",
        isSuperAdmin: formData.accessLevel === "super_admin",
        createdAt: new Date().toISOString(),
        createdBy: auth.currentUser?.uid || "self_registration"
      });
      
      alert("Admin registration successful! Please contact system administrator for verification.");
      
      // Reset form
      setFormData({
        name: "",
        surname: "",
        adminId: "",
        collegeId: "",
        accessLevel: "",
        department: "",
        phone: "",
        email: "",
        password: "",
        adminType: "",
        responsibilities: ""
      });
      
    } catch (error) {
      console.error("Error:", error);
      alert(`Registration failed: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <h3>Admin Registration</h3>
      <p className="form-note">
        Note: Admin accounts require verification by existing system administrators.
      </p>
      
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
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="adminId">Admin ID *</label>
        <input
          type="text"
          id="adminId"
          name="adminId"
          value={formData.adminId}
          onChange={handleInputChange}
          placeholder="Enter official admin/staff ID"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Enter official email address"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password *</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Create a strong password"
          minLength="8"
          required
        />
        <small>Minimum 8 characters with uppercase, lowercase, and numbers</small>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="collegeId">College/School/District *</label>
          <select
            id="collegeId"
            name="collegeId"
            value={formData.collegeId}
            onChange={handleInputChange}
            required
          >
            <option value="">Select institution</option>
            {colleges.map(college => (
              <option key={college.id} value={college.id}>
                {college.name}
              </option>
            ))}
            <option value="district">District Office</option>
            <option value="provincial">Provincial Office</option>
            <option value="national">National Department</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="accessLevel">Access Level *</label>
          <select
            id="accessLevel"
            name="accessLevel"
            value={formData.accessLevel}
            onChange={handleInputChange}
            required
          >
            <option value="">Select access level</option>
            {accessLevels.map(level => (
              <option key={level} value={level}>
                {level.replace('_', ' ').toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="adminType">Admin Type *</label>
          <select
            id="adminType"
            name="adminType"
            value={formData.adminType}
            onChange={handleInputChange}
            required
          >
            <option value="">Select type</option>
            <option value="principal">Principal/Headmaster</option>
            <option value="vice_principal">Vice Principal</option>
            <option value="hod">Head of Department</option>
            <option value="it_admin">IT Administrator</option>
            <option value="data_manager">Data Manager</option>
            <option value="district_official">District Official</option>
            <option value="system_admin">System Administrator</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            placeholder="e.g., Mathematics, IT Department"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Enter official phone number"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="responsibilities">Responsibilities</label>
        <textarea
          id="responsibilities"
          name="responsibilities"
          value={formData.responsibilities}
          onChange={handleInputChange}
          placeholder="Brief description of your responsibilities"
          rows="3"
        />
      </div>

      <div className="checkbox-group">
        <label className="checkbox-label">
          <input type="checkbox" required />
          <span>I acknowledge that admin accounts require verification and approval</span>
        </label>
        <label className="checkbox-label">
          <input type="checkbox" required />
          <span>I agree to use this system responsibly and protect sensitive data</span>
        </label>
      </div>

      <button type="submit" className="submit-btn">
        Request Admin Access
      </button>
    </form>
  );
};

export default AdminForm;