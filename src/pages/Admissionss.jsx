import React, { useState } from "react";
import './Admission.css';
import Footer from "../components/Footer";
import { db, ref, set, push, createUserWithEmailAndPassword, auth } from "../firebaseConfig";

const Admissionss = () => {
  const schools = [
  "John Orr School of Engineering",
  "Mandisa Shiceka Mathematics, Science and ICT School of Specialization with a focus on Mining",
  "Curtis Nkondo School of Commerce and Entrepreneurial",
  "Dr Molefi Oliphants School of Renewable Energy and Climate",
  "Khutlo Tharo School of Art",
  "Katlehong Technical High School of Engineering, Agriculture and Marine",
  "Phahama SOS",
  "Magaliesburg SOS",
  "Khanya Lesedi SOS",
  "Rhodesfield SOS",
  "Thuto Thiro SOS",
  "Tharabollo Secondary School",
  "Mopholosi Secondary School",
  "Residensia Secondary School",
  "Meyerton High School",
  "New Hope Secondary School",
  "Phahama School of Mining",
  "Rhodesfield School of Aviation",
  "Thuto Thiro School of Renewable Energy",
  "Magaliesburg School of Agriculture, Mining and Tourism",
  "Khanya Lesedi School of Sports",
  "Others",
];
  const [learnerForm, setLearnerForm] = useState({
    name: "",
    surname: "",
    cell: "",
    school: "",
    grade: "",
    province: "",
    parentCell: "",
    email: "",
    password: "",
    agreePromotions: false,
    agreeInfoUsage: false,
  });

  const [parentForm, setParentForm] = useState({
    name: "",
    surname: "",
    childName: "",
    childGrade: "",
    childSchool: "",
    cell: "",
    email: "",
    password: "",
  });
   
  const[teacherForm, setTeacherForm] = useState({
    name: "",
    surname: "",
    teacherId: "",
    school: "",
    subject: "",
    phone: "",
    email: "",
    password: ""
  });

  const[adminForm, setAdminForm] = useState({
    name: "",
    surname: "",
    adminId: "",
    school: "",
    role: "",
    phone: "",
    email: "",
    password: ""
  });

   const handleLearnerInputChange = (e) => {
    setLearnerForm({ ...learnerForm, [e.target.name]: e.target.value });
  };

  const handleParentInputChange = (e) => {
    setParentForm({ ...parentForm, [e.target.name]: e.target.value });
  };
  const handleTeacherInputChange = (e) => {
    setTeacherForm({ ...teacherForm, [e.target.name]: e.target.value });
  };
  const handleAdminInputChange = (e) => {
    setAdminForm({ ...adminForm, [e.target.name]: e.target.value });
  };

  const handleLearnerSubmit = async (e) => {
  e.preventDefault();
  
  try {
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      learnerForm.email,
      learnerForm.password
    );

    const userId = userCredential.user.uid;
    
    // ✅ ADD DEBUG LOGS
    console.log("User ID created:", userId);
    console.log("Database reference:", db);
    console.log("Saving to path:", `users/${userId}`);
    
    // Save to Realtime Database
    await set(ref(db, `users/${userId}`), {
      ...learnerForm,
      uid: userId,
      role: "learner",
      createdAt: new Date().toISOString()
    });
    
    console.log("✅ Data saved successfully!");
    alert("Learner registered successfully!");
    
  } catch (error) {
    console.error("❌ Error saving to Firebase:", error);
    alert(`Failed to register: ${error.message}`);
  }
};

const handleParentSubmit = async (e) => {
  e.preventDefault();
  console.log("Parent form submitted:", parentForm); // ✅ Debugging

  try {
    // 1️⃣ Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      parentForm.email,
      parentForm.password
    );

    const userId = userCredential.user.uid;

    // 2️⃣ Save parent details in Realtime Database
    await set(ref(db, `users/${userId}`), {
  ...parentForm,
  uid: userId,
  role: "parent"
});

    // 3️⃣ Success feedback
    alert("Parent registered successfully!");
    console.log("Parent added to Firebase."); // ✅ Confirm Firebase success

    // 4️⃣ Reset form
    setParentForm({
      name: "",
      surname: "",
      childName: "",
      childGrade: "",
      childSchool: "",
      cell: "",
      email: "",
      password: ""
    });

  } catch (error) {
    console.error("Error adding parent: ", error);
    alert(`Failed to register parent: ${error.message}`);
  }
};

const handleTeacherSubmit = async (e) => {
  e.preventDefault();
  console.log("Teacher form submitted:", teacherForm); // ✅ Debugging

  try {
    // 1️⃣ Create teacher in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      teacherForm.email,
      teacherForm.password // make sure teacherForm has password field
    );

    const userId = userCredential.user.uid;

    // 2️⃣ Save teacher details in Realtime Database
    await set(ref(db, `users/${userId}`), {
  ...teacherForm,
  uid: userId,
  role: "teacher"
});

    // 3️⃣ Success
    alert("Teacher registered successfully!");
    console.log("Teacher added to Firebase."); // ✅ Confirm Firebase success

    // 4️⃣ Reset form
    setTeacherForm({
      name: "",
      surname: "",
      teacherId: "",
      school: "",
      subject: "",
      phone: "",
      email: "",
      password: "" // reset password too
    });

  } catch (error) {
    console.error("Error adding teacher: ", error);
    alert(`Failed to register teacher: ${error.message}`);
  }
};

const handleAdminSubmit = async (e) => {
  e.preventDefault();
  console.log("Admin form submitted:", adminForm); // ✅ Debugging

  try {
    // 1️⃣ Create admin in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      adminForm.email,
      adminForm.password // ensure password exists in form
    );

    const userId = userCredential.user.uid;

    // 2️⃣ Save admin details in Realtime Database
    await set(ref(db, `users/${userId}`), {
  ...adminForm,
  uid: userId,
  role: "admin"
});

    // 3️⃣ Success
    alert("Admin registered successfully!");
    console.log("Admin added to Firebase."); // ✅ Confirm Firebase success

    // 4️⃣ Reset form
    setAdminForm({
      name: "",
      surname: "",
      adminId: "",
      school: "",
      role: "",
      phone: "",
      email: "",
      password: ""
    });

  } catch (error) {
    console.error("Error adding admin: ", error);
    alert(`Failed to register admin: ${error.message}`);
  }
};

  return (
    <div className="admission-page">
      <div className="admission-container">
        <div className="overlay"></div>

        <div className="forms-container">
        
          {/* Learners Registration Form */}
          <div className="form learners-form">
            <h2>Learners Registration</h2>
            <form onSubmit={handleLearnerSubmit}>
              <label htmlFor="learner-name">Name</label>
              <input
                type="text"
                id="learner-name"
                name="name"
                value={learnerForm.name}
                onChange={handleLearnerInputChange}
                placeholder="Enter your name"
                required
              />

              <label htmlFor="learner-surname">Surname</label>
              <input
                type="text"
                id="learner-surname"
                name="surname"
                value={learnerForm.surname}
                onChange={handleLearnerInputChange}
                placeholder="Enter your surname"
                required
              />

              <label htmlFor="learner-cell">Phone Number</label>
              <input
                type="tel"
                id="learner-cell"
                name="cell"
                value={learnerForm.cell}
                onChange={handleLearnerInputChange}
                placeholder="Enter your Phone number"
                required
              />

              <label htmlFor="learner-school">School Name</label>
              <select
  id="learner-school"
  name="school"
  value={learnerForm.school}
  onChange={handleLearnerInputChange}
  required
>
  <option value="">Select your school</option>
  {schools.map((school, index) => (
    <option key={index} value={school}>
      {school}
    </option>
  ))}
</select>

              <label htmlFor="learner-grade">Grade</label>
              <input
                type="text"
                id="learner-grade"
                name="grade"
                value={learnerForm.grade}
                onChange={handleLearnerInputChange}
                placeholder="Enter your grade"
                required
              />

              <label htmlFor="learner-province">Province</label>
              <input
                type="text"
                id="learner-province"
                name="province"
                value={learnerForm.province}
                onChange={handleLearnerInputChange}
                placeholder="Enter your province"
                required
              />

              <label htmlFor="parent-cell">Parents' Phone Number</label>
              <input
                type="tel"
                id="parent-cell"
                name="parentCell"
                value={learnerForm.parentCell}
                onChange={handleLearnerInputChange}
                placeholder="Enter parent's Phone number"
                required
              />
              <label htmlFor="learner-email">Email</label>
<input
  type="email"
  id="learner-email"
  name="email"
  value={learnerForm.email || ""}
  onChange={handleLearnerInputChange}
  placeholder="Enter your email"
  required
/>

<label htmlFor="learner-password">Password</label>
<input
  type="password"
  id="learner-password"
  name="password"
  value={learnerForm.password || ""}
  onChange={handleLearnerInputChange}
  placeholder="Enter your password"
  required
/>
<label>
  <input
    type="checkbox"
    name="agreePromotions"
    checked={learnerForm.agreePromotions}
    onChange={(e) =>
      setLearnerForm({ ...learnerForm, agreePromotions: e.target.checked })
    }
    required
  />
  You agree TLP APP to send educational program and promotions
</label>

         {/* <label>
  <input
    type="checkbox"
    name="agreeInfoUsage"
    checked={learnerForm.agreeInfoUsage}
    onChange={(e) =>
      setLearnerForm({ ...learnerForm, agreeInfoUsage: e.target.checked })
    }
    required
  />
  Your information will be used by TLP APP for technical and lightbulb
  for Maths, Science and Technology classes
</label> */}
              <button type="submit">Register</button>
            </form>
          </div>

          
          {/* Parents Registration Form */}
          <div className="form parents-form">
            <h2>Parents Registration</h2>
            <form onSubmit={handleParentSubmit}>
              <label htmlFor="parent-name">Name</label>
              <input
                type="text"
                id="parent-name"
                name="name"
                value={parentForm.name}
                onChange={handleParentInputChange}
                placeholder="Enter your name"
                required
              />

              <label htmlFor="parent-surname">Surname</label>
              <input
                type="text"
                id="parent-surname"
                name="surname"
                value={parentForm.surname}
                onChange={handleParentInputChange}
                placeholder="Enter your surname"
                required
              />

              <label htmlFor="child-name">Child's Name</label>
              <input
                type="text"
                id="child-name"
                name="childName"
                value={parentForm.childName}
                onChange={handleParentInputChange}
                placeholder="Enter your child's name"
                required
              />

              <label htmlFor="child-grade">Child's Grade</label>
              <input
                type="text"
                id="child-grade"
                name="childGrade"
                value={parentForm.childGrade}
                onChange={handleParentInputChange}
                placeholder="Enter your child's grade"
                required
              />

              <label htmlFor="child-school">Child's School Name</label>
              <select
                id="child-school"
                name="childSchool"
                value={parentForm.childSchool}
                onChange={handleParentInputChange}
                required
              >
                <option value="">Select your child's school</option>
                {schools.map((school, index) => (
                 <option key={index} value={school}>
                  {school}
                </option>
                ))}    
              </select>

<label htmlFor="parent-own-cell">Phone Number</label>
<input
  type="tel"
  id="parent-own-cell"  // ← CHANGED
  name="cell"
  value={parentForm.cell}
  onChange={handleParentInputChange}
  placeholder="Enter your Phone number"
  required
/>

              <label htmlFor="parent-email">Email </label>
              <input
                type="email"
                id="parent-email"
                name="email"
                value={parentForm.email}
                onChange={handleParentInputChange}
                placeholder="Enter your email "
                required/>

              <label htmlFor="parent-password">Password</label>
<input
  type="password"
  id="parent-password"
  name="password"
  value={parentForm.password}
  onChange={handleParentInputChange}
  placeholder="Enter a password"
  required
/>
              <button type="submit">Register</button>
            </form>
          </div>

          {/* Teacher Registration Form */}
          <div className="form">
            <h2>Teacher Registration</h2>
            <form onSubmit={handleTeacherSubmit}>
              <label htmlFor="teacher-name">Name</label>
              <input type="text" id="teacher-name" onChange={handleTeacherInputChange} placeholder="Enter your name" required />

              <label htmlFor="teacher-surname">Surname</label>
              <input type="text" id="teacher-surname" onChange={handleTeacherInputChange} placeholder="Enter your surname" required />

              <label htmlFor="teacher-id">Teacher ID</label>
              <input type="text" id="teacher-id" onChange={handleTeacherInputChange} placeholder="Enter your teacher ID" required />

              <label htmlFor="teacher-school">School</label>
              <select id="teacher-school" onChange={handleTeacherInputChange} required>
                 <option value="">Select your school</option>
                {schools.map((school, index) => (
                 <option key={index} value={school}>
                  {school}
                </option>
                ))}
              </select>

              <label htmlFor="teacher-subject">Subject(s) Taught</label>
              <input type="text" id="teacher-subject" onChange={handleTeacherInputChange} placeholder="Enter subject(s) you teach" required />

              <label htmlFor="teacher-phone">Phone Number</label>
              <input type="tel" id="teacher-phone" onChange={handleTeacherInputChange} placeholder="Enter your phone number" required />

              <label htmlFor="teacher-email">Email</label>
              <input type="email" id="teacher-email" onChange={handleTeacherInputChange} placeholder="Enter your email" required />

              <label htmlFor="teacher-password">Password</label>
<input
  type="password"
  id="teacher-password"
  onChange={handleTeacherInputChange}
  placeholder="Enter a password"
  required
/>
              <button type="submit">Register</button>
            </form>
          </div>

          {/* Admin Registration Form */}
          <div className="form">
            <h2>Admin Registration</h2>
            <form onSubmit={handleAdminSubmit}>
              <label htmlFor="admin-name">Name</label>
              <input type="text" id="admin-name" onChange={handleAdminInputChange} placeholder="Enter your name" required />

              <label htmlFor="admin-surname">Surname</label>
              <input type="text" id="admin-surname" onChange={handleAdminInputChange} placeholder="Enter your surname" required />

              <label htmlFor="admin-id">Admin ID</label>
              <input type="text" id="admin-id" onChange={handleAdminInputChange} placeholder="Enter your admin ID" required />

              <label htmlFor="admin-school">School/District</label>
              <select id="admin-school" onChange={handleAdminInputChange} required>
                <option value="">Select your school/district</option>
                <option value="school1">John Orr School of Engineering</option>
                <option value="school2">Mandisa Shiceka Mathematics, Science and ICT School</option>
                <option value="school3">Curtis Nkondo School of Commerce and Entrepreneurial</option>
                <option value="school4">Dr Molefi Oliphants School of Renewable Energy and Climate</option>
                <option value="school5">Khutlo Tharo School of Art</option>
                <option value="school6">Katlehong Technical High School</option>
                <option value="district">District Office</option>
              </select>

              <label htmlFor="admin-role">Role</label>
              <input type="text" id="admin-role" onChange={handleAdminInputChange} placeholder="Enter your role (e.g., Principal)" required />

              <label htmlFor="admin-phone">Phone Number</label>
              <input type="tel" id="admin-phone" onChange={handleAdminInputChange} placeholder="Enter your phone number" required />

              <label htmlFor="admin-email">Email</label>
              <input type="email" id="admin-email" onChange={handleAdminInputChange} placeholder="Enter your email" required />

              <label htmlFor="admin-password">Password</label>
<input
  type="password"
  id="admin-password"
  onChange={handleAdminInputChange}
  placeholder="Enter a password"
  required
/>
              <button type="submit">Register</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Admissionss;
