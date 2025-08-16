// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC_loCLGsyfxPiJuqXkQAbwo3tDXweeHro",
  authDomain: "gen-30-3d0e3.firebaseapp.com",
  projectId: "gen-30-3d0e3",
  storageBucket: "gen-30-3d0e3.firebasestorage.app",
  messagingSenderId: "387312837401",
  appId: "1:387312837401:web:5a55aee2034f4673a89b88",
  measurementId: "G-GM3S91M86G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Firestore
const db = getFirestore(app);
export { app, db, analytics };