// Modul Konfigurasi Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
// Jika kamu ingin pakai Analytics (opsional), tambahkan:
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-analytics.js";

// Konfigurasi Firebase (dari project kamu sendiri)
const firebaseConfig = {
  apiKey: "AIzaSyCOp2bz0Lkt57u3borvyZ8VwRKOmMV1IhM",
  authDomain: "input-nilai-mahasiswa-49a30.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-49a30",
  storageBucket: "input-nilai-mahasiswa-49a30.firebasestorage.app",
  messagingSenderId: "328679700480",
  appId: "1:328679700480:web:56b2205444307f234340e5",
  measurementId: "G-0HZ7DCERPG"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firestore (Database)
export const db = getFirestore(app);

// Jika kamu ingin aktifkan Analytics (opsional)
// const analytics = getAnalytics(app);