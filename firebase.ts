import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase, serverTimestamp, increment } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBFULyBNxumleDYeIRAaUCmfEHfKV2xtL4",
  authDomain: "scroll-9f30f.firebaseapp.com",
  projectId: "scroll-9f30f",
  storageBucket: "scroll-9f30f.appspot.com",
  messagingSenderId: "906639031243",
  appId: "1:906639031243:web:361998c5384732f2d3944e",
  measurementId: "G-FCSP5VE4BP",
  databaseURL: "https://scroll-9f30f-default-rtdb.firebaseio.com",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);
export { serverTimestamp, increment };
