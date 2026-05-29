import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCxvlJyXz6yR5-B1jmAZOfuj4JFfCSX3kQ",
  authDomain: "task-manager-app-7fe0a.firebaseapp.com",

  databaseURL:
    "https://task-manager-app-7fe0a-default-rtdb.asia-southeast1.firebasedatabase.app",

  projectId: "task-manager-app-7fe0a",
  storageBucket: "task-manager-app-7fe0a.firebasestorage.app",
  messagingSenderId: "877317191993",
  appId: "1:877317191993:web:b26a105353d5c83f8cd0e8",
  measurementId: "G-WN61LFS5LP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);