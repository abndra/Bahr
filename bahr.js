import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  increment,
  serverTimestamp,
  orderBy,
  limit,
  onSnapshot,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyChUmm5mUx-z-I_eaidAC03uygFYO1op0E",
  authDomain: "bahr-53421.firebaseapp.com",
  projectId: "bahr-53421",
  storageBucket: "bahr-53421.firebasestorage.app",
  messagingSenderId: "920589139642",
  appId: "1:920589139642:web:59cbf0ca270fe7f8a50c83",
  measurementId: "G-W7X4K1194K",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

const CLOUDINARY_CONFIG = {
  cloud_name: "dh2ullgpr",
  api_key: "153646991219522",
  api_secret: "7fuwyj0vHvUPY3WsYH5zkEnpgDM",
};

const MALE_AVATAR = "https://res.cloudinary.com/dgoss36do/image/upload/v1771155091/p2uuvrzdbnlyzerxtjt6.png";
const FEMALE_AVATAR = "https://res.cloudinary.com/dgoss36do/image/upload/v1771155605/vdpab7kkqnotywzejw6y.png";

async function sha1(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hash = await crypto.subtle.digest("SHA-1", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function generateSignature(params) {
  const sortedKeys = Object.keys(params).sort();
  const toSign =
    sortedKeys.map((key) => `${key}=${params[key]}`).join("&") +
    CLOUDINARY_CONFIG.api_secret;
  return sha1(toSign);
}

async function uploadToCloudinary(file, folder = "bahr_profiles") {
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = await generateSignature({ folder, timestamp });

  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloud_name}/image/upload`;
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", CLOUDINARY_CONFIG.api_key);
  formData.append("timestamp", timestamp);
  formData.append("signature", signature);
  formData.append("folder", folder);

  const res = await fetch(url, { method: "POST", body: formData });
  return await res.json();
}

async function checkUniqueUID(uid) {
  const q = query(collection(db, "users"), where("uid", "==", uid));
  const snapshot = await getDocs(q);
  return snapshot.empty;
}

async function saveUserToFirestore(userData) {
  return await addDoc(collection(db, "users"), userData);
}

async function getUserByEmail(email) {
  const q = query(collection(db, "users"), where("email", "==", email));
  const snapshot = await getDocs(q);
  if (!snapshot.empty) {
    const docData = snapshot.docs[0];
    return { id: docData.id, ...docData.data() };
  }
  return null;
}

export {
  app,
  analytics,
  auth,
  db,
  googleProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  sendEmailVerification,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  increment,
  serverTimestamp,
  orderBy,
  limit,
  onSnapshot,
  setDoc,
  uploadToCloudinary,
  checkUniqueUID,
  saveUserToFirestore,
  getUserByEmail,
  MALE_AVATAR,
  FEMALE_AVATAR,
  CLOUDINARY_CONFIG,
};