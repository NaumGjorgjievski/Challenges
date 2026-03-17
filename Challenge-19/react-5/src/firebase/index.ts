import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBe-JPbHCsmssynaX6Kq8o47qlBrFLzIEE",
  authDomain: "react-5-e56ad.firebaseapp.com",
  projectId: "react-5-e56ad",
  storageBucket: "react-5-e56ad.firebasestorage.app",
  messagingSenderId: "521886574457",
  appId: "1:521886574457:web:56cbab8f702d220ab271a8",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
