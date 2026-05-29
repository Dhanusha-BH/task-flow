# TaskFlow 🚀

A modern and responsive Task Management Web Application built using React, Firebase, Tailwind CSS, and Vite.

TaskFlow allows users to manage tasks efficiently through different workflow stages including Todo, In Progress, and Done.

---

# 📌 Live Demo

Frontend Deployment Link:
(Add your Vercel deployment link here after deployment)

Example:

```txt
https://taskflow.vercel.app
```

---



# ✨ Features

## Authentication

* User Registration
* User Login
* Firebase Authentication
* Protected Dashboard Routes
* Logout Functionality

---

## Task Management

Users can:

* Create Tasks
* Delete Tasks
* Move Tasks between stages:

  * Todo
  * In Progress
  * Done

Each task contains:

* Task Title
* Task Description
* Priority Level
* Due Date
* Workflow Stage

---

## Dashboard Features

* Modern responsive UI
* Task statistics panel
* Real-time task updates
* Workflow-based task organization
* Dynamic task counters
* Priority color indicators

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM

## Backend & Database

* Firebase Authentication
* Firebase Realtime Database

## Hosting

* Vercel

---

# 📁 Project Structure

```txt
src/
│
├── firebase/
│   └── firebase.js
│
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
│
├── components/
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# ⚙️ Installation & Setup

## Clone Repository

```bash
git clone <your-github-repository-link>
```

---

## Navigate to Project Folder

```bash
cd task-manager
```

---

## Install Dependencies

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

---

# 🔥 Firebase Setup

Create a Firebase project from:

```txt
https://console.firebase.google.com/
```

Enable:

* Authentication (Email/Password)
* Realtime Database

Then create:

```txt
src/firebase/firebase.js
```

Add your Firebase configuration inside it.

---

# 🧠 Technical Decisions

## Why React?

React provides:

* Component-based architecture
* Fast UI rendering
* Easy state management
* Better scalability

---

## Why Firebase?

Firebase was chosen because:

* Easy authentication integration
* Realtime database support
* Fast deployment
* Beginner-friendly backend solution

---

## Why Tailwind CSS?

Tailwind CSS helped in:

* Faster UI development
* Responsive design
* Cleaner styling workflow
* Modern UI implementation

---

# ⚠️ Assumptions

* Users are authenticated using email/password authentication only.
* Tasks are stored globally inside Firebase Realtime Database.
* Every task belongs to one workflow stage at a time.
* Internet connection is required for Firebase services.

---

# 🔄 Tradeoffs

* Firebase Realtime Database was used instead of a custom backend API for faster development.
* Global task storage was implemented instead of user-specific task collections to simplify the assignment.
* Search and editing features were intentionally kept minimal to focus on completing core requirements cleanly.

---

# 🚀 Future Improvements

Possible future enhancements:

* Edit Task functionality
* Drag and Drop Task Management
* User-specific task collections
* Dark Mode
* Notifications & Reminders
* Backend API with Node.js & Express
* JWT Authentication
* MongoDB Integration

---

# 📱 Responsive Design

The application is fully responsive and works across:

* Desktop
* Tablet
* Mobile devices

---

# 🧪 Error & Loading Handling

The application handles:

* Empty task states
* Authentication errors
* Invalid login attempts
* Firebase realtime updates
* Empty database scenarios

---


