import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import {
  getAnalytics
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import {
  addDoc,
  collection,
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAPFaOVwGi8NzzSUqvDYbm0idgu1Ok3sfw",
  authDomain: "dropletic-3663f.firebaseapp.com",
  projectId: "dropletic-3663f",
  storageBucket: "dropletic-3663f.firebasestorage.app",
  messagingSenderId: "374381404811",
  appId: "1:374381404811:web:d25484f32d06a36161ea8e",
  measurementId: "G-EZZCRXNY3R"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

function ensureToastContainer() {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  return container;
}

function showToast(variant, message) {
  const container = ensureToastContainer();
  const toast = document.createElement("div");
  toast.className = `toast toast-${variant}`;
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("visible");
  });

  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

function showError(message) {
  showToast("error", message);
}

function showSuccess(message) {
  showToast("success", message);
}

const loginForm = document.getElementById("login-panel");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const emailInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById("login-email")
    );
    const passwordInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById("login-password")
    );

    const email = emailInput?.value.trim() || "";
    const password = passwordInput?.value || "";

    if (!email || !password) {
      showError("Please enter your email and password.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      showSuccess("Logged in successfully.");
      setTimeout(() => {
        window.location.href = "home.html";
      }, 900);
    } catch (err) {
      console.error(err);
      showError(err.message || "Failed to log in.");
    }
  });
}


const signupForm = document.getElementById("signup-panel");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById("signup-name")
    );
    const emailInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById("signup-email")
    );
    const passwordInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById("signup-password")
    );
    const confirmInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById("signup-confirm")
    );

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const password = passwordInput?.value || "";
    const confirmPassword = confirmInput?.value || "";

    if (!name || !email || !password || !confirmPassword) {
      showError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      return;
    }

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;

      try {
        await addDoc(collection(db, "users"), {
          uid: user.uid,
          name,
          email,
          authProvider: "local",
          createdAt: new Date()
        });
      } catch (firestoreError) {
        console.warn("User created, but failed to save profile:", firestoreError);
      }

      showSuccess("Account created successfully.");
      setTimeout(() => {
        window.location.href = "home.html";
      }, 900);
    } catch (err) {
      console.error(err);
      showError(err.message || "Failed to create account.");
    }
  });
}

export async function logout() {
  await signOut(auth);
}