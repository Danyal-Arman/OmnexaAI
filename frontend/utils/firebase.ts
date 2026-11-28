// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: (import.meta as ImportMeta & { readonly env: { readonly VITE_FIREBASE_API_KEY: string } }).env.VITE_FIREBASE_API_KEY,
  authDomain: "omnexaai-58864.firebaseapp.com",
  projectId: "omnexaai-58864",
  storageBucket: "omnexaai-58864.firebasestorage.app",
  messagingSenderId: "733587209262",
  appId: "1:733587209262:web:99dd51d7cdf55baab673bf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth= getAuth(app)
export const googleProvider = new GoogleAuthProvider();