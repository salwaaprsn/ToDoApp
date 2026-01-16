import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC6WixwCFYbOKRVTSewoJy4ukF3BKjPM2w",
  authDomain: "todolistapp-54b4e.firebaseapp.com",
  projectId: "todolistapp-54b4e",
  storageBucket: "todolistapp-54b4e.firebasestorage.app",
  messagingSenderId: "862689267274",
  appId: "1:862689267274:web:e313c7a5f5b457d4cfa0b3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);