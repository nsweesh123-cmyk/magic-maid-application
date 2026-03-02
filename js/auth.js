// ============================================
// MAGIC MAID CLEANING — Authentication Module
// ============================================
import { auth, db } from './firebase-config.js';
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import {
    doc, getDoc
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// ---------- Login ----------
export async function loginUser(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'users', cred.user.uid));
    if (!userDoc.exists()) throw new Error('User profile not found in database.');
    const userData = userDoc.data();
    if (userData.active === false) throw new Error('Account is deactivated. Contact admin.');
    return { uid: cred.user.uid, ...userData };
}

// ---------- Logout ----------
export async function logoutUser() {
    await signOut(auth);
    window.location.href = getBasePath() + 'login.html';
}

// ---------- Password Reset ----------
export async function resetPassword(email) {
    await sendPasswordResetEmail(auth, email);
}

// ---------- Role-Based Redirect ----------
function redirectByRole(role) {
    const base = getBasePath();
    if (role === 'admin') {
        window.location.href = base + 'admin/resumen.html';
    } else if (role === 'employee') {
        window.location.href = base + 'employee/today.html';
    } else {
        window.location.href = base + 'login.html';
    }
}

// ---------- Auth Guard ----------
// Call this on protected pages to enforce login + role
export function requireAuth(allowedRole) {
    return new Promise((resolve, reject) => {
        onAuthStateChanged(auth, async (user) => {
            if (!user) {
                window.location.href = getBasePath() + 'login.html';
                reject('No user');
                return;
            }
            try {
                const userDoc = await getDoc(doc(db, 'users', user.uid));
                if (!userDoc.exists()) {
                    await signOut(auth);
                    window.location.href = getBasePath() + 'login.html';
                    reject('No profile');
                    return;
                }
                const userData = userDoc.data();
                if (userData.active === false) {
                    await signOut(auth);
                    window.location.href = getBasePath() + 'login.html';
                    reject('Inactive');
                    return;
                }
                if (allowedRole && userData.role !== allowedRole) {
                    redirectByRole(userData.role);
                    reject('Wrong role');
                    return;
                }
                resolve({ uid: user.uid, ...userData });
            } catch (err) {
                console.error('Auth check error:', err);
                reject(err);
            }
        });
    });
}

// ---------- Check if logged in (for login page) ----------
export function redirectIfLoggedIn() {
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            try {
                const userDoc = await getDoc(doc(db, 'users', user.uid));
                if (userDoc.exists()) {
                    redirectByRole(userDoc.data().role);
                }
            } catch (err) {
                console.error('Redirect check error:', err);
            }
        }
    });
}

// ---------- Get current user data ----------
export function getCurrentUser() {
    return new Promise((resolve) => {
        onAuthStateChanged(auth, async (user) => {
            if (!user) { resolve(null); return; }
            try {
                const userDoc = await getDoc(doc(db, 'users', user.uid));
                if (userDoc.exists()) {
                    resolve({ uid: user.uid, ...userDoc.data() });
                } else {
                    resolve(null);
                }
            } catch (err) {
                console.error('Get user error:', err);
                resolve(null);
            }
        });
    });
}

// ---------- Helper: detect base path ----------
function getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/admin/') || path.includes('/employee/')) {
        return '../';
    }
    return './';
}

console.log('🔐 Auth module loaded');
