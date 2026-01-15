import React from 'react';
//import "./style.css";
import "./vr_ar.css";
import Footer from '../components/Footer';

const vr_ar = () => {
  return (
    <div>
        <section id="about-vr-ar" className="section">
            <h2>Virtual Reality || Augmented Reality in Education</h2>
            <p className="p">
                Our platforms allow for students to interact in a synchronous yet virtual environment. 
                Educators are given training and access to over 9,000 3D objects to teach and train a variety of subjects to students and teachers.
            </p> <br></br>
            <p className="p">
                We build AR experiences that blend the real with the digital, making information both accessible and engaging.
            </p>
        </section>

        <section id="subjects-covered" className="section">
            <h2>Subjects Covered</h2>
            <ul className="ul">
                <li>Plumbing</li>
                <li>Welding</li>
                <li>Construction</li>
                <li>Piping fitting</li>
                <li>Electrical</li>
                <li>Mechanical</li>
                <li>Hospitality</li>
                <li>Art</li>
                <li>Music</li>
                <li>Science</li>
                <li>Technology</li>
                <li>Engineering</li>
                <li>Mathematics</li>
                <li>Driving class</li>
                <li>Computer</li>
                <li>And more...</li>
            </ul>
        </section>

        <section id="benefits-of-vr" className="section">
            <h2>Benefits of Virtual Reality (VR) in Education</h2>
            <ul className="p">
                <li><strong>A better sense of place:</strong> Augmented reality has positively impacted education, enhancing learning processes, particularly in geometry where it explains basic operations such as perimeters, areas, and diameters.</li>
                <li><strong>Scale learning experiences:</strong> VR provides spaces for scaled experiences that lead to practical learning.</li>
                <li><strong>Learn by doing:</strong> Students can learn by doing when using VR goggles.</li>
                <li><strong>Visual learning:</strong> VR enables students to become visual learners, visualizing complex issues and concepts more easily.</li>
            </ul>
        </section>
        <Footer />
    </div>
  )
}

export default vr_ar;