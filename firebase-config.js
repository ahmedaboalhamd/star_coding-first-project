import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAfAmOV49OanOoWrflSgmkZY07bl_Ff5GM",
  authDomain: "star-coding-9b78e.firebaseapp.com",
  projectId: "star-coding-9b78e",
  storageBucket: "star-coding-9b78e.firebasestorage.app",
  messagingSenderId: "1038501218126",
  appId: "1:1038501218126:web:5cbfa43fce9932fcd5001f",
  measurementId: "G-PER891B7T8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

