import React, { useState } from "react";
import './Admission.css';
import Footer from "../components/Footer";
import LearnerForm from "./LearnerForm";
import ParentForm from "./ParentForm";
import TeacherForm from "./TeacherForm";
import AdminForm from "./AdminForm";

const Admission = () => {
  const [selectedRole, setSelectedRole] = useState("");

  const roles = [
    { id: "learner", label: "Learner", icon: "📚" },
    { id: "parent", label: "Parent", icon: "👨‍👩‍👧‍👦" },
    { id: "teacher", label: "Teacher", icon: "👨‍🏫" },
    { id: "admin", label: "Admin", icon: "👨‍💼" }
  ];

  const renderForm = () => {
    switch(selectedRole) {
      case "learner": return <LearnerForm />;
      case "parent": return <ParentForm />;
      case "teacher": return <TeacherForm />;
      case "admin": return <AdminForm />;
      default: return null;
    }
  };

  return (
    <div className="admission-page">
      <div className="admission-container">
        {/* REMOVE THIS OVERLAY or fix its position */}
        {/* <div className="overlay"></div> */}
        
        <div className="registration-wrapper">
          {/* Role Selection (Only shows when no role selected) */}
          {!selectedRole && (
            <div className="role-selection">
              <h2>Register as</h2>
              <p className="subtitle">Select your role to continue</p>
              
              <div className="role-cards">
                {roles.map((role) => (
                  <div 
                    key={role.id} 
                    className="role-card"
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <div className="role-icon">{role.icon}</div>
                    <h3>{role.label}</h3>
                    <p>Click to register as {role.label.toLowerCase()}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Form Container (Shows when role is selected) */}
          {selectedRole && (
            <div className="form-container">
              <div className="form-header">
                <button 
                  className="back-button"
                  onClick={() => setSelectedRole("")}
                >
                  ← Back to Role Selection
                </button>
                <h2>{selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Registration</h2>
              </div>
              {renderForm()}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Admission;