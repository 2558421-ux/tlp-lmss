import React, { useState } from 'react';
import "./subjects.css";
import johnOrr from '../assets/img/john_orr.jpg';
import mandisaLogo from '../assets/img/mandisa_logo.jpg';
import nkondoLogo from '../assets/img/nkondo_logo.jpg';
import molefiLogo from '../assets/img/molefi_logo.jpg';
import khutloLogo from '../assets/img/khutlo_logo.jpg';
import katlehongLogo from '../assets/img/katlehong_logo.jpg';
import Footer from '../components/Footer';
import { addDoc, collection } from "firebase/firestore";
import { sendSignInLinkToEmail } from "firebase/auth";
import { db, auth } from "../firebaseConfig";

const Subjects = ({ navigate, params }) => {  // Add params prop
    const schoolId = params?.schoolId;
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        idPassport: "",
        phone: "",
        email: "",
        grade: "",
        school: "",
        selectedCourses: [],
        selectedSchools: []
    });

    const courses = [
        "Science", "Technology", "Mathematics", "Accounting", "Economics", "Art", "Robotics and Coding"
    ];

    const schoolsList = [
        "John Orr School of Engineering",
        "Mandisa Shiceka Mathematics, Science and ICT School of Specialization with a focus on Mining",
        "Curtis Nkondo School of Commerce and Entrepreneurial",
        "Dr Molefi Oliphants School of Renewable Energy and Climate",
        "Khutlo Tharo School of Art",
        "Katlehong Technical High School of Engineering, Agriculture and Marine"
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target;
        console.log(`Checkbox clicked: ${value}, Checked: ${checked}`);
    
        setFormData((prevState) => {
            const updatedCourses = checked
                ? [...prevState.selectedCourses, value]
                : prevState.selectedCourses.filter(course => course !== value);
    
            console.log("Updated selectedCourses:", updatedCourses);
            return { ...prevState, selectedCourses: updatedCourses };
        });
    };
      

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        // Ensure formData exists before trying to access its properties
        if (!formData || !formData.email || !formData.phone) {
            alert("Please provide a valid email and phone number.");
            return;
        }
    
        try {
            // Save registration data to Firebase
            const docRef = await addDoc(collection(db, "registrations"), formData);
            console.log("Document written with ID: ", docRef.id);
    
            // Send email confirmation
            const actionCodeSettings = {
                url: 'https://yourdomain.com/confirm',
                handleCodeInApp: true,
            };
    
            await sendSignInLinkToEmail(auth, formData.email, actionCodeSettings);
            alert("Registration successful! A confirmation email has been sent.");
            
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Registration failed. Please try again.");
        }
    };

    return (
        <div className='body'>
             <button className='back-button' onClick={() => navigate('home')}>← Back to Home</button>
      
                {schoolId && <h2>Viewing subjects for: {schoolId}</h2>}
            <div className="subjects-li">
             
                {/* School 1 */}
                <section className="school-sections">
                    <h2>John Orr school of engineering</h2>
                    <img src={johnOrr} alt="School One Logo" className="school-logo" />
                    <ul>
                        <li>Civil Services</li>
                        <li>Civil Constructions</li>
                        <li>Civil Woodworking</li>
                        <li>Electrical Digital</li>
                        <li>Electrical Power System</li>
                        <li>Mechanical Automotive</li>
                        <li>Mechanical Fitting and Machining</li>
                        <li>Mechanical Welding</li>
                        <li>Engineering Graphics and Design</li>
                    </ul>
                </section>

                {/* School 2 */}
                <section className="school-sections">
                    <h2>Mandisa Shiceka Mathematics, Science and ICT School of Specialization with a focus on Mining</h2>
                    <img src={mandisaLogo} alt="School Two Logo" className="school-logo" />
                    <ul>
                        <li>Robotics and coding</li>
                        <li>Mining</li>
                        <li>Electrical</li>
                        <li>Mechanical</li>
                        <li>ICT</li>
                        <li>Maths</li>
                        <li>Sciences</li>
                    </ul>
                </section>

                {/* School 3 */}
                <section className="school-sections">
                    <h2>Curtis Nkondo School of Commerce and Entrepreneurial</h2>
                    <img src={nkondoLogo} alt="School Three Logo" className="school-logo" />
                    <ul>
                        <li>CAT</li>
                        <li>Electrical</li>
                        <li>Commerce</li>
                        <li>Accounting</li>
                        <li>Business Studies</li>
                        <li>Mechanics</li>
                        <li>Science</li>
                        <li>Design</li>
                        <li>Agricultural</li>
                        <li>Law</li>
                        <li>Consumer</li>
                        <li>Fitting and Turning</li>
                    </ul>
                </section>

                {/* School 4 */}
                <section className="school-sections">
                    <h2>Dr Molefi Oliphants School of Renewable energy and climate</h2>
                    <img src={molefiLogo} alt="School Four Logo" className="school-logo" />
                    <ul>
                        <li>Mathematics</li>
                        <li>Mathematical Literacy</li>
                        <li>Accounting</li>
                        <li>History</li>
                        <li>Geography</li>
                        <li>Agricultural</li>
                        <li>Sciences</li>
                        <li>Economics</li>
                        <li>Business Studies</li>
                        <li>Energy</li>
                        <li>Geographic</li>
                        <li>Consumer</li>
                        <li>Robotics and Coding</li>
                        <li>CAT</li>
                    </ul>
                </section>

                {/* School 5 */}
                <section className="school-sections">
                    <h2>Khutlo Tharo school of Art</h2>
                    <img src={khutloLogo} alt="School Five Logo" className="school-logo" />
                    <ul>
                        <li>History</li>
                        <li>Geography</li>
                        <li>Religion Studies</li>
                        <li>Music</li>
                        <li>Visual Arts</li>
                        <li>Dramatic Arts</li>
                        <li>Commerce</li>
                        <li>Accounting</li>
                        <li>Business Studies</li>
                        <li>Economics</li>
                        <li>Accounting</li>
                        <li>Mathematics</li>
                        <li>Sciences</li>
                        <li>CAT</li>
                        <li>Hospitality Studies</li>
                        <li>Tourism</li>
                        <li>Agricultural Sciences</li>
                        <li>Robotics and Coding</li>
                    </ul>
                </section>

                {/* School 6 */}
                <section className="school-sections">
                    <h2>Katlehong Technical High School of Engineering, Agriculture and Marine</h2>
                    <img src={katlehongLogo} alt="School Six Logo" className="school-logo" />
                    <ul>
                        <li>Science</li>
                        <li>Mechanical</li>
                        <li>CAT</li>
                        <li>Electrical</li>
                        <li>Welding</li>
                        <li>Pipe Fitting</li>
                        <li>Agricultural</li>
                        <li>Music</li>
                        <li>Robotics and Coding</li>
                        <li>Geography</li>
                        <li>History</li>
                        <li>Visual Arts</li>
                        <li>Economics</li>
                        <li>Accounting</li>
                        <li>Information Technology</li>
                        <li>Graphics Design</li>
                    </ul>
                </section>

                {/* School 7 */}
                <section className="school-sections">
                    <h1>Mining and Construction Machinery Operators Training</h1>
                    <ul>
                        <li>Forklift</li>
                        <li>Reach Truck</li>
                        <li>PPT</li>
                        <li>Mobile Crane</li>
                        <li>Over Head Crane</li>
                        <li>Tower Crane</li>
                        <li>Reach Stacker</li>
                        <li>Telehandler</li>
                        <li>Bob Cat</li>
                        <li>TLB</li>
                        <li>Front End Loader</li>
                        <li>Excavator</li>
                        <li>ADT Dump Truck</li>
                        <li>777 Dump Truck</li>
                        <li>Grader</li>
                        <li>LHD Scoop</li>
                        <li>Drill Rig</li>
                        <li>Dozer</li>
                        <li>Super Link</li>
                    </ul>
                </section>

                {/* School 8 */}
                <section className="school-sections">
                    <h1>Artisans Skilled and semi skilled training courses</h1>
                    <ul>
                        <li>Electrical Engineering</li>
                        <li>Boiler Maker Level 1-2</li>
                        <li>Boiler Maker Level 1-4</li>
                        <li>Pipe Fitter Cat 1-2</li>
                        <li>Pipe Fitter Cat 1-5</li>
                        <li>Carpentry Training</li>
                        <li>Plumbing Training</li>
                        <li>Scaffolding Training</li>
                        <li>Argon Welding</li>
                        <li>CO2 Welding</li>
                        <li>Aluminum Welding</li>
                        <li>Stainless Steel Welding</li>
                        <li>Aluminum Doors and Windows</li>
                        <li>Fitter and Turner Training</li>
                        <li>Millwright Training</li>
                        <li>Diesel Mechanics</li>
                        <li>Building and Construction</li>
                        <li>Paving and Tiles Training</li>
                        <li>Mechanical Fitter</li>
                        <li>Auto Electrical Engineering</li>
                        <li>Blasting Training</li>
                        <li>Competence A Training</li>
                        <li>Competence B Training</li>
                    </ul>
                </section>

                <section className="school-sections">
                    <h1>Thuto Thiro School of Renewable Energy</h1>
                    <ul>
                        <li>Mechanical</li>
                        <li>Construction</li>
                        <li>Turning and Fitting</li>
                        <li>Welding</li>
                        <li>Sciences</li>
                        <li>CAT</li>
                        <li>Solar</li>
                        <li>Hydro-power</li>
                        <li>Graphics and Design</li>
                        <li>Electrical</li>
                        <li>Coding</li>
                        <li>Maths</li>
                        <li>History</li>
                        <li>Accounting</li>
                        <li>Commercials</li>
                        <li>Art</li>
                        <li>Agriculture</li>
                        <li>IT</li>
                    </ul>
                </section>

                <section className="school-sections">
                    <h1>Rhodesfield School of Aviation</h1>
                    <ul>
                        <li>Graphics and Design</li>
                        <li>Aviation</li>
                        <li>Mechanical</li>
                        <li>CAT</li>
                        <li>Electrical Technology</li>
                        <li>Civil services</li>
                        <li>Sciences</li>
                        <li>CAT</li>
                        <li>Drones</li>
                        <li>Maths</li>
                        <li>Art</li>
                        <li>IT</li>
                        <li>Turning and Fitting</li>
                    </ul>
                </section>
                
                
                {/* School 11 */}
                <section className="school-sections">
                    <h1>Saturdays and afternoon classes </h1>
                    <ul>
                        <li>Science</li>
                        <li>Technology</li>
                        <li>Mathematics</li>
                        <li>Accounting</li>
                        <li>Economics</li>
                        <li>Art</li>
                        <li>Robotic and Coding</li>
                    </ul>
                </section>

                {/* Afternoon Classes Registration Form */}
                <section className="registration-form">
                    <h3>Register for Afternoon Classes</h3>
                    <form onSubmit={handleSubmit}>
                        <label>
                            Name:
                            <input type="text" name="name" placeholder='Enter your name' value={formData.name} onChange={handleChange} required />
                        </label>
                        <label>
                            Surname:
                            <input type="text" name="surname"  placeholder='Enter your surname' value={formData.surname} onChange={handleChange} required />
                        </label>
                        <label>
                            Grade:
                            <input type="text" name="grade"  placeholder='Enter your grade' value={formData.grade} onChange={handleChange} required />
                        </label>
                        <label>
                            School:
                            <input type="text" name="school" value={formData.school} onChange={handleChange} required />
                        </label>
                        <fieldset>
                            <legend>Select Schools You Want to Join:</legend>
                            {schoolsList.map((school, index) => (
                                <div key={index} className="checkbox-container">
                                    <label>
                                        <input
                                            type="checkbox"
                                            value={school}
                                            checked={formData.selectedSchools.includes(school)}
                                            onChange={(e) => handleCheckboxChange(e, 'selectedSchools')}
                                        />
                                        {school}
                                    </label>
                                </div>
                            ))}
                        </fieldset>

                        <button type="submit">Submit</button>
                    </form>
                </section>
            </div>
            <Footer />
        </div>
    );
};

export default Subjects;



