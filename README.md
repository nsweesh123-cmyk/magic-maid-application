# Magic Maid Cleaning — Web Application

A complete operational web application for Magic Maid Cleaning, a professional residential cleaning company. The app manages clients, employees, assignments, and checklists with two separate interfaces: **Admin** and **Employee**.

## 🚀 Quick Start

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"** → name it (e.g., `magic-maid-cleaning`)
3. Enable **Google Analytics** (optional) → Click **Create**

### 2. Enable Authentication

1. In Firebase Console → **Authentication** → **Get Started**
2. Click **Email/Password** → **Enable** → **Save**

### 3. Create Firestore Database

1. Go to **Firestore Database** → **Create Database**
2. Choose **Start in test mode** (you'll update rules later)
3. Select your preferred region → **Enable**

### 4. Get Your Firebase Config

1. Go to **Project Settings** (gear icon) → **General**
2. Scroll to **"Your apps"** → Click the web icon `</>`
3. Register app with nickname (e.g., `magic-maid-web`)
4. Copy the `firebaseConfig` object

### 5. Update the Config

Open `js/firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
};
```

### 6. Add Your Logo

Place your logo file as `assets/logo.png`. A white version for dark backgrounds works best.

### 7. Seed Sample Data

1. Open `seed.html` in a browser (served via a local server)
2. Click **"Create Sample Data"**
3. This creates demo users, clients, properties, tasks, and assignments

### 8. Deploy Security Rules

Copy the contents of `firestore.rules` and paste them into:
Firebase Console → **Firestore** → **Rules** tab → **Publish**

### 9. Run the App

Serve the files using any static server:

```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8080
```

Open `http://localhost:8080/login.html`

## 🔐 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@magicmaid.com | Admin123! |
| Employee | carmen@magicmaid.com | Employee123! |
| Employee | maria@magicmaid.com | Employee123! |

## 📁 Project Structure

```
magic-maid-app/
├── index.html              → Redirects to login
├── login.html              → Shared login page
├── forgot-password.html    → Password recovery
├── seed.html               → Sample data generator
├── firestore.rules         → Firestore security rules
├── admin/
│   ├── dashboard.html      → Stats, today's table, activity feed
│   ├── clients.html        → Client management (CRUD)
│   ├── client-detail.html  → Client info, properties, history
│   ├── employees.html      → Employee card grid
│   ├── tasks.html          → Checklist management
│   ├── assignments.html    → Calendar + list view
│   └── reports.html        → Revenue stats, chart, CSV export
├── employee/
│   ├── today.html          → Daily assignments view
│   └── job-detail.html     → Interactive checklist
├── css/
│   └── app.css             → Complete design system
├── js/
│   ├── firebase-config.js  → Firebase initialization
│   ├── auth.js             → Authentication module
│   └── app.js              → Translations & utilities
└── assets/
    └── logo.png            → Company logo
```

## ✨ Key Features

- **Role-based access** — Admin dashboard vs Employee mobile view
- **Real-time updates** — Firestore onSnapshot listeners
- **Offline support** — IndexedDB persistence enabled
- **Bilingual** — English/Spanish toggle (EN/ES)
- **Auto client codes** — Sequential MM-XXXX generation
- **Interactive checklists** — Instant save on checkbox tap
- **Calendar view** — Month navigation with status dots
- **CSV export** — Download completed job reports
- **Mobile-first employee view** — Optimized for 375px+

## ⚠️ Important Notes

- **Price data** is NEVER shown in employee views
- **Phone numbers** are NEVER shown in employee views
- All data comes from Firebase — no hardcoded users
- Use `type="module"` for all script tags (required for ES modules)
- The app requires HTTPS or localhost for Firebase Auth
