// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBv5stLuw8BpLbZN7Vq40f5rHieEUzFTk8",
  authDomain: "fir-auth-project-b2dd9.firebaseapp.com",
  projectId: "fir-auth-project-b2dd9",
  storageBucket: "fir-auth-project-b2dd9.firebasestorage.app",
  messagingSenderId: "827514164065",
  appId: "1:827514164065:web:6879786269d56d0135ab20",
  measurementId: "G-VL5WEVHV73"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);