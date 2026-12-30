import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBmxCkE8zyPWJlLuYmr94KLecifSqIWiyc",
  authDomain: "selspittswebapp.firebaseapp.com",
  projectId: "selspittswebapp",
  storageBucket: "selspittswebapp.firebasestorage.app",
  messagingSenderId: "497379024041",
  appId: "1:497379024041:web:e0accb7def5b711b451db8",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

export { app, auth, googleProvider, githubProvider };
