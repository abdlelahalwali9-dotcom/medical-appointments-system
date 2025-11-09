// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDVO9gdl9hiqJvW3Td2smfJTxVn1tKDfCU",
  authDomain: "medical-appointments-sys-e45de.firebaseapp.com",
  projectId: "medical-appointments-sys-e45de",
  storageBucket: "medical-appointments-sys-e45de.firebasestorage.app",
  messagingSenderId: "1034051190510",
  appId: "1:1034051190510:web:6d3c13361f616399537dff",
  measurementId: "G-ET78WZNMPS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;

