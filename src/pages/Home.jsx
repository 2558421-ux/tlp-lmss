import React from 'react';
import './Homes.css';

// Import images (make sure to add these to your project)
import johnOrrImg from '../assets/img/john_orr.jpg';
import mandisaImg from '../assets/img/mandisa_logo.jpg';
import nkondoImg from '../assets/img/nkondo_logo.jpg';
import molefiImg from '../assets/img/molefi_logo.jpg';
import khutloImg from '../assets/img/khutlo_logo.jpg';
import katlehongImg from '../assets/img/katlehong_logo.jpg';
import eduLogo from '../assets/img/edu_logo.png';
import manReading from '../assets/img/man_reading.png';
import Footer from '../components/Footer';
import { FaBookOpen } from 'react-icons/fa';

const Home = ({ navigate }) => {
  
  const goToSubjects = (schoolId) => {
    navigate('subjects', { schoolId });  // Passes parameters
  };

  return (
    <div className="home-page">
      {/* Showcase Section with Background Image */}
      <section id="showcase" >
          <h1><marquee> Register to study online with us</marquee></h1>
          <p>Education website that connects various schools and their respective teachers, principals, parents, students and so on</p>
      </section>

      {/* <button className="icon-button" onClick={() => navigate('subjects')}>
          <FaBookOpen/>
          <span className="icon-labels">Register for June Programme</span>
      </button> */}

      {/* Main Content with School Cards */}
      <div className="school-cards">
          {/* School 1 */}
          <div className="school-card" onClick={() => goToSubjects('school1')}>
            <img src={johnOrrImg} alt="John Orr School" />
            <h3>John Orr School of Engineering</h3>
            <p>Grade 8-12</p>
          </div>

          {/* School 2 */}
          <div className="school-card" onClick={() => goToSubjects('school2')}>
            <img src={mandisaImg} alt="Mandisa Shiceka School" />
            <h3>Mandisa Shiceka Mathematics, Science and ICT School of Specialisation with a focus on Mining</h3>
            <p>Grade 8-12</p>
          </div>

          {/* School 3 */}
          <div className="school-card" onClick={() => goToSubjects('school3')}>
            <img src={nkondoImg} alt="Curtis Nkondo School" />
            <h3>Curtis Nkondo School of Commerce and Entrepreneurial</h3>
            <p>Grade 8-12</p>
          </div>

          {/* School 4 */}
          <div className="school-card" onClick={() => goToSubjects('school4')}>
            <img src={molefiImg} alt="Dr Molefi Oliphants School" />
            <h3>Dr Molefi Oliphants School of Renewable energy and climate</h3>
            <p>Grade 8-12</p>
          </div>

          {/* School 5 */}
          <div className="school-card" onClick={() => goToSubjects('school5')}>
            <img src={khutloImg} alt="Khutlo Tharo School" />
            <h3>Khutlo Tharo School of Art</h3>
            <p>Grade 8-12</p>
          </div>

          {/* School 6 */}
          <div className="school-card" onClick={() => goToSubjects('school6')}>
            <img src={katlehongImg} alt="Katlehong Technical High School" />
            <h3>Katlehong Technical High School of Engineering, Agriculture and Marine</h3>
            <p>Grade 8-12</p>
          </div>
        </div>

      {/* Download Section */}
      <section className="download">
        <div><p>Get our EDU Chat App from play store</p></div>
        <div className="secret">
          <button>
            <a href="https://play.google.com/store/apps/details?id=com.eduapp.learners" target="_blank" rel="noopener noreferrer">
              Download
            </a>
          </button>
          <img className="edulogo" src={eduLogo} alt="EDU Logo" />   
        </div>
      </section>
      <Footer />
    </div>
  );
};


export default Home;

