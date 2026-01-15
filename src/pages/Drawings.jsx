import React from 'react';
import './Drawings.css';

import img1 from '../assets/img/imgOne.jpg';
import img2 from '../assets/img/imgTwo.jpg';
import img3 from '../assets/img/imgThree.jpg';
import video1 from '../assets/videos/demo-video.mp4';
import video2 from '../assets/videos/videoTwo.mp4';
import video3 from '../assets/videos/videoThree.mp4';
import Footer from '../components/Footer';

const categories = [
  'Electronics',
  'Construction',
  'Mining',
  'Electrical',
  'Carpentry',
  'Renewable Energy and Alternative',
  'Art and Design',
  'Manufacturing',
  'Telecoms',
  'Engineering',
  'Mechanical',
  'Plumbing',
  'And more...'
];

const Drawings = () => {
  return (
    <div className="drawings-page">
      <h1 className="page-title">Technical Skills & Engineering Drawings</h1>

      {/* Grid Media Section */}
      <div className="media-grid">
        <img src={img1} alt="Electronics" className="media-item" />
        <img src={img2} alt="Mining" className="media-item" />
        <img src={img3} alt="Engineering" className="media-item" />
        <video className="media-item" controls>
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video className="media-item" controls>
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video className="media-item" controls>
          <source src={video3} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Start Drawing Button */}
      <div className="start-drawing-btn">
        <a href="/drawing-portal" className="draw-button">Start Drawing</a>
      </div>

      {/* Detailed Description */}
      <div className="details-section">
        <h2>Explore Engineering & CAD Design</h2>
        <p>
          This platform offers a comprehensive approach to learning and practicing Computer-Aided Design (CAD)
          and engineering drafting. Inspired by tools like AutoCAD, we support intuitive drawing experiences
          for architecture, electrical, mechanical, and civil engineering disciplines.
        </p>
        <p>
          Learn line-based design, 3D modeling, blueprint reading, scaling, and more. Whether you're sketching
          wiring plans or construction layouts, our smart drawing portal is equipped with templates, snapping tools,
          layers, export features, and cloud autosave for collaborative teams.
        </p>
      </div>

      {/* Category Grid */}
      <h2 className="section-title">Available Sectors</h2>
      <div className="category-grid">
        {categories.map((category, index) => (
          <div key={index} className="category-card">
            {category}
          </div>
        ))}
      </div>
      < Footer />
    </div>
  );
};

export default Drawings;