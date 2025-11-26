import { app } from "./firebase-init.js";
// Firebase authentication elements importe
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const auth = getAuth(app);

// Login Funtion export

export function LoginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Logout Funtion export
export function LogoutUser() {
  return signOut(auth);
}
const authButton = document.getElementById("authButton");

// Auth button state management export
export function ManageAuthButton() {
  if (!authButton) return;
  onAuthStateChanged(auth, (user) => {
    if (user) {
      authButton.textContent = "Logout";
      authButton.onclick = async () => {
        await LogoutUser();
        window.location.href = "Login.html";
      };
    } else {
      authButton.textContent = "Login";
      authButton.onclick = () => {
        window.location.href = "Login.html";
      };
    }
  });
}

// Protect Admin Page

export function ProtecctAdminPage() {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "Login.html";
    }
  });
}
