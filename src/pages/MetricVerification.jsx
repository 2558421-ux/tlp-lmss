import React, { useState } from 'react';
//import "./style.css";
import "./Metric.css";
import Footer from '../components/Footer';

const MetricVerification = () => {
  const [result, setResult] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add logic for verification here
    setResult('Verification result will appear here');
  };

  return (
    <div>
      <header>
        <h1>Metric Certificate Verification</h1>
        <p>Verify the authenticity of a Metric Certificate using the details below.</p>
      </header>

      <main>
        <form id="verificationForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name and Surname:</label>
            <input type="text" id="fullName" name="fullName" placeholder="Enter full name" required />
          </div>

          <div className="form-group">
            <label htmlFor="schoolName">School Name:</label>
            <input type="text" id="schoolName" name="schoolName" placeholder="Enter school name" required />
          </div>

          <div className="form-group">
            <label htmlFor="yearOfMatric">Year of Metric:</label>
            <input type="number" id="yearOfMatric" name="yearOfMatric" placeholder="Enter year of matriculation" required />
          </div>

          <div className="form-group">
            <label htmlFor="certificateNumber">Certificate Number:</label>
            <input type="text" id="certificateNumber" name="certificateNumber" placeholder="Enter certificate number" required />
          </div>

          <button type="submit">Verify Certificate</button>
        </form>

        <div id="result">
          {result && <p>{result}</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MetricVerification;
