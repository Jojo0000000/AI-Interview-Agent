
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-eb8df.firebaseapp.com",
  projectId: "interviewiq-eb8df",
  storageBucket: "interviewiq-eb8df.firebasestorage.app",
  messagingSenderId: "418968423032",
  appId: "1:418968423032:web:44d5966427740f2b5efb8d"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}
