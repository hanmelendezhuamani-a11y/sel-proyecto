// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFKJhQ9-g8r1Dhq2mkcTpR1fuujv5kMPg",
  authDomain: "sel-react-firebase.firebaseapp.com",
  projectId: "sel-react-firebase",
  storageBucket: "sel-react-firebase.firebasestorage.app",
  messagingSenderId: "164837824858",
  appId: "1:164837824858:web:778e741805af4843b83b63"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();