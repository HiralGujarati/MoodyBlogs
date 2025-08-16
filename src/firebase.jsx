// Firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXU5aCy20Y8nly4fAMjHFMdKKiGrKIEug",
  authDomain: "blog-9ead4.firebaseapp.com",
  projectId: "blog-9ead4",
  storageBucket: "blog-9ead4.firebasestorage.app",
  messagingSenderId: "258553314840",
  appId: "1:258553314840:web:d7159b2c0a119b0a704d6d",
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
