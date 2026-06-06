// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA8PdZtIS9YeJ_stj-MCxNI9aa0dno5hX0",
  authDomain: "movix-app-tapesh.firebaseapp.com",
  projectId: "movix-app-tapesh",
  storageBucket: "movix-app-tapesh.appspot.com",
  messagingSenderId: "22025053444",
  appId: "1:22025053444:web:3706e4c53ddbd464b35c51",
  measurementId: "G-V1JMCND494"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();