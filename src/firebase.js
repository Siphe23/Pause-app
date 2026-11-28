import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase web configuration is public client configuration. Restrict its API key
// in Google Cloud and protect data with Firebase Authentication + Firestore Rules.
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
};

const required = ["apiKey", "authDomain", "projectId", "appId"];
const missing = required.filter((key) => !firebaseConfig[key]);
if (missing.length) {
  // Fail clearly during local setup instead of silently pretending auth works.
  console.error(`Missing Firebase configuration: ${missing.join(", ")}. Check pause-app/.env.`);
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
