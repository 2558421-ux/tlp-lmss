import React, { useState, useEffect } from "react";
import { 
  db, ref, set, 
  createUserWithEmailAndPassword, 
  auth,
  onValue
} from "../firebaseConfig";

const TeacherForm = () => {
  const [colleges, setColleges] = useState([]);
  const [subjects, setSubjects] = useState([]);
  
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    teacherId: "",
    collegeId: "",
    subjects: [],
    phone: "",
    email: "",
    password: "",
    qualification: "",
    yearsOfExperience: "",
    specialization: ""
  });

  useEffect(() => {
    // Fetch colleges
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

    // Fetch subjects
    const subjectsRef = ref(db, "subjects");
    onValue(subjectsRef, (snapshot) => {
      if (snapshot.exists()) {
        const subjectsData = snapshot.val();
        const subjectsArray = Object.keys(subjectsData).map(key => ({
          id: key,
          ...subjectsData[key]
        }));
        setSubjects(subjectsArray);
      }
    });
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      // Handle multiple subject selection
      if (name === 'subject') {
        setFormData(prev => {
          const newSubjects = checked 
            ? [...prev.subjects, value]
            : prev.subjects.filter(sub => sub !== value);
          return { ...prev, subjects: newSubjects };
        });
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const userId = userCredential.user.uid;
      
      // Get college name
      const selectedCollege = colleges.find(c => c.id === formData.collegeId);
      
      // Save teacher to database
      await set(ref(db, `users/${userId}`), {
        ...formData,
        collegeName: selectedCollege?.name || "",
        role: "teacher",
        status: "pending", // Admin must approve
        createdAt: new Date().toISOString()
      });
      
      alert("Teacher registration submitted! Awaiting admin approval.");
      
      // Reset form
      setFormData({
        name: "",
        surname: "",
        teacherId: "",
        collegeId: "",
        subjects: [],
        phone: "",
        email: "",
        password: "",
        qualification: "",
        yearsOfExperience: "",
        specialization: ""
      });
      
    } catch (error) {
      console.error("Error:", error);
      alert(`Registration failed: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="teacher-form">
      <h3>Teacher Registration</h3>
      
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
        <label htmlFor="teacherId">Teacher ID *</label>
        <input
          type="text"
          id="teacherId"
          name="teacherId"
          value={formData.teacherId}
          onChange={handleInputChange}
          placeholder="Enter your official teacher ID"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="collegeId">College/School *</label>
        <select
          id="collegeId"
          name="collegeId"
          value={formData.collegeId}
          onChange={handleInputChange}
          required
        >
          <option value="">Select your college/school</option>
          {colleges.map(college => (
            <option key={college.id} value={college.id}>
              {college.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Subjects You Teach *</label>
        <div className="checkbox-grid">
          {subjects.map(subject => (
            <label key={subject.id} className="checkbox-label">
              <input
                type="checkbox"
                name="subject"
                value={subject.id}
                checked={formData.subjects.includes(subject.id)}
                onChange={handleInputChange}
              />
              <span>{subject.name}</span>
            </label>
          ))}
        </div>
        {formData.subjects.length === 0 && (
          <div className="error-text">Please select at least one subject</div>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="qualification">Highest Qualification *</label>
          <input
            type="text"
            id="qualification"
            name="qualification"
            value={formData.qualification}
            onChange={handleInputChange}
            placeholder="e.g., B.Ed, M.Ed, PhD"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="yearsOfExperience">Years of Experience *</label>
          <input
            type="number"
            id="yearsOfExperience"
            name="yearsOfExperience"
            value={formData.yearsOfExperience}
            onChange={handleInputChange}
            placeholder="e.g., 5"
            min="0"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="specialization">Specialization</label>
        <input
          type="text"
          id="specialization"
          name="specialization"
          value={formData.specialization}
          onChange={handleInputChange}
          placeholder="e.g., Mathematics, Science Education"
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Enter your phone number"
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
          placeholder="Enter your email"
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
          placeholder="Create a password (min 6 characters)"
          minLength="6"
          required
        />
      </div>

      <button type="submit" className="submit-btn">
        Register as Teacher
      </button>
    </form>
  );
};

export default TeacherForm;