// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 

// Your web app's real Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6IxYWc_fDeGpQmX2fqEenUuvCgj8OUHQ",
  authDomain: "sol-undetermined.firebaseapp.com",
  projectId: "sol-undetermined",
  storageBucket: "sol-undetermined.firebasestorage.app",
  messagingSenderId: "687754779669",
  appId: "1:687754779669:web:c74836142f0ec488bf021c",
  measurementId: "G-2DKDQVNHT1"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore Database and export it for page.js to use
const db = getFirestore(app);

export { db };