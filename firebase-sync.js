import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  deleteUser,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAcnT2TPlb3Obx8Qz0-n9pZTT-qCbMC1KQ",
  authDomain: "kluand-app.firebaseapp.com",
  projectId: "kluand-app",
  storageBucket: "kluand-app.firebasestorage.app",
  messagingSenderId: "142221429195",
  appId: "1:142221429195:web:1f31269bf7807107ca0e4e"
};

const fbApp = initializeApp(firebaseConfig);
const auth = getAuth(fbApp);
const db = getFirestore(fbApp);

window.KluandCloud = {
  user: null,

  async syncProgressToCloud(progressObj) {
    if (!this.user) return;
    try {
      await setDoc(doc(db, "users", this.user.uid), {
        name: this.user.name,
        email: this.user.email,
        progress: progressObj,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (e) {
      console.warn("Guardado local activo (sin red):", e.message);
    }
  },

  async register(name, email, pass) {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const initialProgress = { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} };
    await setDoc(doc(db, "users", cred.user.uid), {
      name,
      email,
      progress: initialProgress,
      createdAt: new Date().toISOString()
    });
    this.user = { uid: cred.user.uid, name, email };
    return { user: this.user, progress: initialProgress };
  },

  async login(email, pass) {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const snap = await getDoc(doc(db, "users", cred.user.uid));
    const data = snap.exists() ? snap.data() : { name: email.split("@")[0], email, progress: { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} } };
    this.user = { uid: cred.user.uid, name: data.name, email: data.email || email };
    return { user: this.user, progress: data.progress || { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} } };
  },

  async recover(email) {
    await sendPasswordResetEmail(auth, email);
  },

  async logout() {
    await signOut(auth);
    this.user = null;
  },

  async deleteAccount() {
    if (!auth.currentUser) return;
    const uid = auth.currentUser.uid;
    await deleteDoc(doc(db, "users", uid));
    await deleteUser(auth.currentUser);
    this.user = null;
  }
};

onAuthStateChanged(auth, async (fbUser) => {
  if (fbUser && typeof window.onCloudSessionReady === "function") {
    try {
      const snap = await getDoc(doc(db, "users", fbUser.uid));
      const data = snap.exists() ? snap.data() : { name: fbUser.email.split("@")[0], email: fbUser.email, progress: { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} } };
      window.KluandCloud.user = { uid: fbUser.uid, name: data.name, email: fbUser.email };
      window.onCloudSessionReady(window.KluandCloud.user, data.progress);
    } catch (e) {}
  }
});
