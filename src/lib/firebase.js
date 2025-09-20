"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCMdgyLkBik9NYjcqhYNnpWwd0B17rivkY",
  authDomain: "myprojext-45057.firebaseapp.com",
  projectId: "myprojext-45057",
  storageBucket: "myprojext-45057.firebasestorage.app",
  messagingSenderId: "465434881095",
  appId: "1:465434881095:web:ea1951d49dd347d3b7d562",
  measurementId: "G-LPDSL44CB3"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 