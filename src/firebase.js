// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDeqC75dCqC0MrYWIxG7LBdro4g4t3XdpE",
  authDomain: "tlp-app-ab539.firebaseapp.com",
  databaseURL: "https://tlp-app-ab539-default-rtdb.firebaseio.com", // ← ADD THIS
  projectId: "tlp-app-ab539",
  storageBucket: "tlp-app-ab539.firebasestorage.app",
  messagingSenderId: "172858980530",
  appId: "1:172858980530:web:af7d2381889467d470f1ab",
  measurementId: "G-P39Y0FVH30"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);