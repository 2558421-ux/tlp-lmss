import React, { useState, useEffect } from "react";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { getDatabase, ref, set, onValue } from "firebase/database";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCEBDtiLCRnczYry8HllTE_44mP3md0jOU",
  authDomain: "people-212ba.firebaseapp.com",
  databaseURL: "https://people-212ba-default-rtdb.firebaseio.com",
  projectId: "people-212ba",
  storageBucket: "people-212ba.appspot.com",
  messagingSenderId: "214126557733",
  appId: "1:214126557733:web:4bf56e6b231bf0f1ecddcc",
  measurementId: "G-LM6EYPMSVL"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const OnlineStudies = () => {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const studentsRef = ref(db, "students");
    onValue(studentsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setStudents(Object.values(data));
      }
    });
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;
      setUser(loggedUser);
      set(ref(db, `students/${loggedUser.uid}`), {
        name: loggedUser.displayName,
        email: loggedUser.email,
        uid: loggedUser.uid,
      });
    } catch (error) {
      console.error("Login Failed:", error);
    }
  };

  return (
    <div>
      <h1>Online Studies Platform</h1>
      {!user ? (
        <button onClick={handleLogin}>Login with Google</button>
      ) : (
        <div>
          <h2>Welcome, {user.displayName}</h2>
          <h3>Online Participants:</h3>
          <ul>
            {students.map((student) => (
              <li key={student.uid}>{student.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OnlineStudies;
