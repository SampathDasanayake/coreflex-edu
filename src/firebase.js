import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIRBASE_APP_ID
};
console.log("test:",process.env.REACT_APP_TEST_VAR)
console.log(process.env.REACT_APP_FIREBASE_API_KEY);
console.log("Api key:",process.env.REACT_APP_FIREBASE_API_KEY);
console.log("All REACT_APP_ vars:", Object.keys(process.env).filter(k => k.startsWith("REACT_APP_")));

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);