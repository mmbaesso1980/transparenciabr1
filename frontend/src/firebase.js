import { initializeApp }  from "firebase/app";
import { getFirestore }   from "firebase/firestore";
import { getAuth }        from "firebase/auth";
import { getFunctions }   from "firebase/functions";

const firebaseConfig = {
  apiKey:            "AIzaSyDU5MEsXFf_z6Xvq5pPtQUIfg-28FsUvVk",
  authDomain:        "transparenciabr.firebaseapp.com",
  projectId:         "transparenciabr",
  storageBucket:     "transparenciabr.firebasestorage.app",
  messagingSenderId: "89728155070",
  appId:             "1:89728155070:web:5dcae5e5dd6016e63f0def",
  measurementId:     "G-LBC36EWDT7"
};

const app = initializeApp(firebaseConfig);
export const db        = getFirestore(app);
export const auth      = getAuth(app);
export const functions = getFunctions(app, "us-central1");
export default app;
