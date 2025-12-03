// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
    apiKey: "AIzaSyAW93PlAFcGuHsUayjB5XjtGHgYkEi8HIg",
    authDomain: "todo-app-1aba8.firebaseapp.com",
    databaseURL: "https://todo-app-1aba8-default-rtdb.firebaseio.com",
    projectId: "todo-app-1aba8",
    storageBucket: "todo-app-1aba8.firebasestorage.app",
    messagingSenderId: "503724408479",
    appId: "1:503724408479:web:eff2bade78127db4de6caa",
    measurementId: "G-P7XWSCEMSD"
  };
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth }; 