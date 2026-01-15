import React from 'react';
import "./InfoCentre.css";
import Footer from '../components/Footer';

const InfoCentre = () => {
  return (
    <div>
      {/* Info Centre Content */}
        <section className="info-section">
          <h2>School Services Offered</h2>
          <p>Our school provides a wide range of services aimed at enhancing the educational experience. These include:</p>
          <ul>
            <li>Personalized tutoring programs for students</li>
            <li>Counseling and psychological support services</li>
            <li>Extracurricular activities and clubs</li>
            <li>Parental support and engagement initiatives</li>
            <li>Health and wellness programs</li>
            <li>Online learning resources and platforms</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>Job Vacancies</h2>
          <p>We are looking for passionate individuals to join our team. Current job vacancies include:</p>
          <div className="job-list" id="job-list">
            <div className="job-item">
              <h3>Mathematics Teacher</h3>
              <p>Location: Gauteng</p>
              <p>Responsibilities: Teach math to high school students and prepare them for exams.</p>
              <button className="apply-job">Apply Now</button>
            </div>
            <div className="job-item">
              <h3>Administrative Assistant</h3>
              <p>Location: Gauteng</p>
              <p>Responsibilities: Assist with administrative tasks and support the school staff.</p>
              <button className="apply-job">Apply Now</button>
            </div>
            <div className="job-item">
              <h3>IT Support Technician</h3>
              <p>Location: Gauteng</p>
              <p>Responsibilities: Provide technical support for school systems and assist with IT infrastructure.</p>
              <button className="apply-job">Apply Now</button>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Available Courses</h2>
          <p>Explore our diverse course offerings designed to cater to different interests and career paths:</p>
          <div className="course-list" id="course-list">
            <div className="course-item">
              <h3>Advanced Mathematics</h3>
              <p>Duration: 12 weeks</p>
              <p>Description: In-depth study of advanced mathematical concepts and applications.</p>
            </div>
            <div className="course-item">
              <h3>Computer Science Basics</h3>
              <p>Duration: 8 weeks</p>
              <p>Description: Introduction to computer science principles and programming.</p>
            </div>
            <div className="course-item">
              <h3>Creative Writing Workshop</h3>
              <p>Duration: 6 weeks</p>
              <p>Description: Enhance your writing skills through creative exercises and feedback.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h1>Bursaries and Contact Details</h1>

          {/* Bursaries Section */}
          <div className="info-container">
            <h2>Bursaries</h2>

            {/* GCRA Bursary */}
            <div className="bursary">
              <h3 style={{ color: 'black' }}>GCRA</h3>
              <p style={{ color: 'black' }}>
                5th Floor, 17 Diagonal Street, Newtown, Johannesburg<br />
                Completed forms can be delivered to:<br />
                Gauteng Shared Services Centre<br />
                78 Fox Street, Standard Bank Building, Lower Ground Floor, Johannesburg<br />
                Forms are available from the following website:<br />
                <a href="http://www.gssc.gpg.gov.za/education/documents/Bursary%20Application%20Form.pdf" target="_blank" rel="noopener noreferrer">Download Form</a><br />
                <a href="http://www.gcracademy.gpg.gov.za" target="_blank" rel="noopener noreferrer">GCRA Website</a><br />
                (011) 556 9000
              </p>
            </div>

            {/* Funza Lushaka Bursary */}
            <div className="bursary">
              <h3 style={{ color: 'black' }}>Funza Lushaka</h3>
              <p style={{ color: 'black' }}>
                National Office Address: 222 Struben Street, Pretoria<br />
                Call Centre: 0800 202 933 | <a href="mailto:callcentre@dbe.gov.za">callcentre@dbe.gov.za</a><br />
                Switchboard: 012 357 3000<br />
                <a href="mailto:inquiries.funzalushaka@dbe.gov.za">inquiries.funzalushaka@dbe.gov.za</a>
              </p>
            </div>

            {/* NSFAS Bursary */}
            <div className="bursary">
              <h3 style={{ color: 'black' }}>NSFAS</h3>
              <p style={{ color: 'black' }}>
                The Halyard, 4 Christiaan Barnard St, Cape Town City Centre, Cape Town<br />
                <a href="https://www.nsfas.org.za" target="_blank" rel="noopener noreferrer">NSFAS Website</a>
              </p>
            </div>
          </div>

          {/* Contact Details Section */}
          <div className="info-container">
            <h2>Contact Details</h2>

            {/* TLP APP Contact */}
            <div className="contact">
              <h3 style={{ color: 'black' }}>TLP APP</h3>
              <p style={{ color: 'black' }}>
                <a href="http://www.tlpapp.org.za" target="_blank" rel="noopener noreferrer">www.tlpapp.org.za</a><br />
                065 636 4649<br />
                Savanna City, Vereeniging, Gauteng
              </p>
            </div>

            {/* Department of Basic Education */}
            <div className="contact">
              <h3 style={{ color: 'black' }}>Department of Basic Education</h3>
              <p style={{ color: 'black' }}>
                222 Struben Street, Pretoria Central, Pretoria, 0001<br />
                GPS Coordinates: 25.741790, 28.189212<br />
                <a href="mailto:info@dbe.gov.za">info@dbe.gov.za</a>
              </p>
            </div>

            {/* Gauteng Department of Education */}
            <div className="contact">
              <h3 style={{ color: 'black' }}>Gauteng Department of Education</h3>
              <p style={{ color: 'black' }}>
                17 Simmonds Street, Marshalltown, Johannesburg, 2000<br />
                <a href="http://www.gauteng.gov.za/Departments" target="_blank" rel="noopener noreferrer">Gauteng Education Website</a>
              </p>
            </div>

            {/* Department of Higher Education */}
            <div className="contact">
              <h3 style={{ color: 'black' }}>Department of Higher Education</h3>
              <p style={{ color: 'black' }}>
                123 Francis Baard Street, Pretoria, 0001<br />
                <a href="http://www.dhet.gov.za" target="_blank" rel="noopener noreferrer">www.dhet.gov.za</a><br />
                Call Centre: 0800 87 2222<br />
                <a href="mailto:callcentre@dhet.gov.za">callcentre@dhet.gov.za</a>
              </p>
            </div>
          </div>
        </section>
        <Footer />
    </div>
  );
};

export default InfoCentre;
