import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";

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
const auth = getAuth(app);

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

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const avatar = document.querySelector(".user-avatar .user-initial");
  if (avatar && user.email) {
    avatar.textContent = user.email.charAt(0).toUpperCase();
  }
});

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      showToast("success", "Logged out successfully.");
      await signOut(auth);
      window.location.href = "index.html";
    } catch (error) {
      console.error("Failed to log out", error);
      showToast("error", "Failed to log out. Please try again.");
    }
  });
}

const yearSpan = document.getElementById("footer-year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

