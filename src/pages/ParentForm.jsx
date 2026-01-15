import React, { useState, useEffect } from "react";
import { 
  db, ref, set, 
  createUserWithEmailAndPassword, 
  auth,
  onValue
} from "../firebaseConfig";

const ParentForm = () => {
  const [colleges, setColleges] = useState([]);
  const [children, setChildren] = useState([{ name: "", grade: "", collegeId: "" }]);
  
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    occupation: ""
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

  const handleChildChange = (index, field, value) => {
    const newChildren = [...children];
    newChildren[index][field] = value;
    setChildren(newChildren);
  };

  const addChild = () => {
    setChildren([...children, { name: "", grade: "", collegeId: "" }]);
  };

  const removeChild = (index) => {
    if (children.length > 1) {
      const newChildren = children.filter((_, i) => i !== index);
      setChildren(newChildren);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const userId = userCredential.user.uid;
      
      // Save parent with children information
      await set(ref(db, `users/${userId}`), {
        ...formData,
        children: children.filter(child => child.name && child.collegeId), // Only save valid children
        role: "parent",
        status: "active",
        createdAt: new Date().toISOString()
      });
      
      alert("Parent registration successful!");
      
      // Reset form
      setFormData({
        name: "",
        surname: "",
        phone: "",
        email: "",
        password: "",
        address: "",
        occupation: ""
      });
      setChildren([{ name: "", grade: "", collegeId: "" }]);
      
    } catch (error) {
      console.error("Error:", error);
      alert(`Registration failed: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="parent-form">
      <h3>Parent Registration</h3>
      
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
          placeholder="Create a password"
          minLength="6"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="address">Home Address</label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          placeholder="Enter your home address"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="occupation">Occupation</label>
        <input
          type="text"
          id="occupation"
          name="occupation"
          value={formData.occupation}
          onChange={handleInputChange}
          placeholder="Enter your occupation"
        />
      </div>

      <div className="children-section">
        <h4>Children Information</h4>
        {children.map((child, index) => (
          <div key={index} className="child-form">
            <div className="form-row">
              <div className="form-group">
                <label>Child {index + 1} Name *</label>
                <input
                  type="text"
                  value={child.name}
                  onChange={(e) => handleChildChange(index, 'name', e.target.value)}
                  placeholder="Child's full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Grade</label>
                <input
                  type="text"
                  value={child.grade}
                  onChange={(e) => handleChildChange(index, 'grade', e.target.value)}
                  placeholder="e.g., Grade 10"
                />
              </div>
            </div>

            <div className="form-group">
              <label>School/College *</label>
              <select
                value={child.collegeId}
                onChange={(e) => handleChildChange(index, 'collegeId', e.target.value)}
                required
              >
                <option value="">Select school</option>
                {colleges.map(college => (
                  <option key={college.id} value={college.id}>
                    {college.name}
                  </option>
                ))}
              </select>
            </div>

            {children.length > 1 && (
              <button 
                type="button" 
                className="remove-child-btn"
                onClick={() => removeChild(index)}
              >
                Remove Child
              </button>
            )}
          </div>
        ))}

        <button 
          type="button" 
          className="add-child-btn"
          onClick={addChild}
        >
          + Add Another Child
        </button>
      </div>

      <button type="submit" className="submit-btn">
        Register as Parent
      </button>
    </form>
  );
};

export default ParentForm;