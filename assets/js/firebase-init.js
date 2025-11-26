import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
  arrayUnion,
  getDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import {
  getStorage,
  ref,
  uploadBytes,
  deleteObject,
  listAll,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-storage.js";
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBfgPNrAqAMkQAQLS-n7xqHnJCRqd4SEXg",
  authDomain: "rakhita-school.firebaseapp.com",
  projectId: "rakhita-school",
  storageBucket: "rakhita-school.firebasestorage.app",
  messagingSenderId: "638131655508",
  appId: "1:638131655508:web:8814aa681cf5d4142beec1",
  measurementId: "G-QMMBQGXNSJ",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
