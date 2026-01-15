import React from 'react';
//import "./style.css";
import "./TeachersCourse.css";

const TeachersCourse = () => {
  return (
    <div>
      <header>
        <h1>Teachers Courses</h1>
      </header>

      <main className="main">
        <section className="course-section">
          <h2>Free Courses</h2>
          <ul className="course-lists">
            <li>Digital Transformation</li>
            <li>Introduction to Cybersecurity</li>
            <li>Microsoft Teams</li>
            <li>Using and Managing AI</li>
            <li>ChatGPT for Education</li>
            <li>How to Use Smart Boards and LMS</li>
            <li>How to Use VR/AR</li>
            <li>Computer Skills</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default TeachersCourse;
