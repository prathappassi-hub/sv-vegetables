import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const app = initializeApp({
  apiKey: "AIzaSyA0exzVZtqrOid8e-eVssFIA4xzTH_ELzs",
  authDomain: "sv-vegetables-a282f.firebaseapp.com",
  projectId: "sv-vegetables-a282f",
  storageBucket: "sv-vegetables-a282f.firebasestorage.app",
  messagingSenderId: "753951973132",
  appId: "1:753951973132:web:9ef7f3bbc2c06daa457329"
});
export const db = getFirestore(app);
export const auth = getAuth(app);
export const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
export { initializeApp };
