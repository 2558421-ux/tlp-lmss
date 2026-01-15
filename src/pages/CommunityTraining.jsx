import React from 'react';
//import "./style.css";
import "./training.css";
import Footer from '../components/Footer';

const CommunityTraining = () => {
  return (
    <div>
      <div className="main">
        {/* Paid Training Section */}
        <section className="training-section">
          <h2>Paid Training</h2>
          <ul className="training-list">
            <li>Cellphone and Laptop Technician - <span className="price">Price</span></li>
            <li>Cybersecurity - <span className="price">Price</span></li>
            <li>ICT - <span className="price">Price</span></li>
            <li>Jewellery - <span className="price">Price</span></li>
            <li>WebApp and Website Development - <span className="price">Price</span></li>
            <li>AI - <span className="price">Price</span></li>
            <li>Digital Marketing - <span className="price">Price</span></li>
          </ul>
        </section>

        {/* Free Training Section */}
        <section className="training-section">
          <h2>Free Courses</h2>
          <ul className="training-list">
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
      </div>
      <Footer />
    </div>
  );
};

export default CommunityTraining;
