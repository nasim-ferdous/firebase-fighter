// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhq16ptdHgqpiaq6-x81iHjaJSdOCZPbo",
  authDomain: "fir-fighter-ceb02.firebaseapp.com",
  projectId: "fir-fighter-ceb02",
  storageBucket: "fir-fighter-ceb02.firebasestorage.app",
  messagingSenderId: "84320325099",
  appId: "1:84320325099:web:cbb614d733046891831dae",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
