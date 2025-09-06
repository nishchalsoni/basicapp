// Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration extracted from google-services.json
const firebaseConfig = {
  apiKey: "AIzaSyAkJ0-Dqav06ngu7diowLuniP-YtwTRSCQ",
  authDomain: "basicapp-90498.firebaseapp.com",
  projectId: "basicapp-90498",
  storageBucket: "basicapp-90498.appspot.com",
  messagingSenderId: "557490072132",
  appId: "1:557490072132:android:76947fb7334a71f2d5ea11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
