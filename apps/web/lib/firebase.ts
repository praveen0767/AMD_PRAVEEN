import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// WHYbY Enterprise Firebase Configuration
// NOTE: These are placeholders. Since we are in a demo/dev environment, 
// the user should replace these with their actual project keys from the Firebase Console.
const firebaseConfig = {
    apiKey: "AIzaSy_PLACEHOLDER_KEY",
    authDomain: "whyby-af794.firebaseapp.com",
    databaseURL: "https://whyby-af794-default-rtdb.firebaseio.com/",
    projectId: "whyby-af794",
    storageBucket: "whyby-af794.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
};

// Initialize Firebase for WHYbY
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, database };
