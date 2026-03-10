// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDAnRyyvF_xOrejYwKzwNPm8YVfR2OkHeg",
  authDomain: "skill-exchange-platform-3cdac.firebaseapp.com",
  projectId: "skill-exchange-platform-3cdac",
  storageBucket: "skill-exchange-platform-3cdac.firebasestorage.app",
  messagingSenderId: "435193045717",
  appId: "1:435193045717:web:7149ce289234ee86e2385c",
  measurementId: "G-HD2Y2SRLHL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);  // Initialize Firestore
const auth = getAuth(app);  // Initialize Auth (if needed)

export { app, db, auth };  // Export db and auth
