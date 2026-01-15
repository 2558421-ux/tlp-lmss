import React from "react";
import Footer from "../components/Footer";
import "./Classes.css"; // Import the CSS

const Classes = () => {
  return (
    <div className="classes-container">
      <div className="classes-card">
        <h3 className="classes-title">Classes</h3>
        <p className="classes-subtitle">Maths, Science and Technology</p>

        <ul className="classes-list">
          <li>Maths</li>
          <li>Maths Lit</li>
          <li>Science</li>
          <li>Technology</li>
          <li>English FAL</li>
          <li>English</li>
          <li>Accounting</li>
          <li>History</li>
          <li>Geography</li>
        </ul>

        {/* <div className="classes-login">
          <a 
            href="https://learn.lightbulbedtech.com/floodlite_classrooms/join_meeting/br7wr1pwadxyq6zhbpf6jrg9anl4syhiaio3cztn" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="login-button"
          >
            Login
          </a>
        </div> */}
      </div>

      <Footer />
    </div>
  );
};

export default Classes;
