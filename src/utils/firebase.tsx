import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAkJ0-Dqav06ngu7diowLuniP-YtwTRSCQ",
  authDomain: "basicapp-90498.firebaseapp.com",
  projectId: "basicapp-90498",
  storageBucket: "basicapp-90498.appspot.com",
  messagingSenderId: "557490072132",
  appId: "1:557490072132:android:76947fb7334a71f2d5ea11"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});
