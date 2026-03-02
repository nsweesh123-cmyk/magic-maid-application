// ============================================
// MAGIC MAID CLEANING — Firebase Configuration
// ============================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, enableIndexedDbPersistence } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

// ⚠️ IMPORTANT: Replace these values with your own Firebase project config
// Go to Firebase Console → Project Settings → General → Your apps → Web app
const firebaseConfig = {
    apiKey: "AIzaSyCYwU99D_VnAb4OHE63QGFddm5cmCWtENw",
    authDomain: "magic-maid-app.firebaseapp.com",
    projectId: "magic-maid-app",
    storageBucket: "magic-maid-app.firebasestorage.app",
    messagingSenderId: "174650882697",
    appId: "1:174650882697:web:dfa32ba790f0fe3f692458"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Authentication
export const auth = getAuth(app);

// Enable offline persistence for Firestore
// This allows the app to work offline and sync when back online
enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
        console.warn('Firestore persistence failed: Multiple tabs open. Persistence can only be enabled in one tab at a time.');
    } else if (err.code === 'unimplemented') {
        console.warn('Firestore persistence not available in this browser.');
    } else {
        console.error('Firestore persistence error:', err);
    }
});

console.log('🔥 Firebase initialized successfully');
