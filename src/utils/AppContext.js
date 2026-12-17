// AppContext.js - shares the logged-in user and favourites with every screen.
// Login/signup/logout use Firebase Authentication.
// Favourites are saved in Firestore (document: users/<userId>) and cached with AsyncStorage.
// Any screen can write:  const { user, favoriteIds, toggleFavorite } = useApp();
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { isFirebaseConfigured } from './firebaseConfig';
import { KEYS, loadData, saveData } from './storage';

const AppContext = createContext(null);

// Turns Firebase's error codes into messages a normal person understands.
function friendlyAuthError(error) {
  switch (error.code) {
    case 'auth/email-already-in-use': return 'An account with this email already exists.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found': return 'Wrong email or password.';
    case 'auth/weak-password': return 'Password is too weak (use at least 6 characters).';
    case 'auth/invalid-email': return 'Please enter a valid email address.';
    case 'auth/network-request-failed': return 'No internet connection. Please try again.';
    case 'auth/too-many-requests': return 'Too many attempts. Please wait a bit and try again.';
    case 'auth/operation-not-allowed': return 'Email/Password login is not enabled in your Firebase project.';
    default: return 'Something went wrong. Please try again.';
  }
}

const notConfiguredResult = {
  ok: false,
  message: 'Firebase is not set up yet. Paste your keys in src/utils/firebaseConfig.js (see README).',
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);             // { uid, name, email } or null
  const [favoriteIds, setFavoriteIds] = useState([]); // e.g. [1, 8, 23]
  const [loading, setLoading] = useState(true);       // true until Firebase tells us who is logged in

  // Firebase calls this function at startup and every time someone logs in or out.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
          email: firebaseUser.email,
        });
        // 1) show the cached favourites immediately
        const cached = await loadData(KEYS.favoritesFor(firebaseUser.uid), []);
        setFavoriteIds(cached);
        setLoading(false);
        // 2) then fetch the real list from Firestore (in the background)
        loadFavoritesFromFirestore(firebaseUser.uid);
      } else {
        setUser(null);
        setFavoriteIds([]);
        setLoading(false);
      }
    });
    return unsubscribe; // stop listening when the app closes
  }, []);

  async function loadFavoritesFromFirestore(uid) {
    try {
      const snapshot = await getDoc(doc(db, 'users', uid));
      if (snapshot.exists()) {
        const ids = snapshot.data().favoriteIds || [];
        setFavoriteIds(ids);
        saveData(KEYS.favoritesFor(uid), ids);
      }
    } catch (error) {
      console.log('Could not load favourites from Firestore (using cached copy):', error.message);
    }
  }

  // ---------- Authentication (Firebase) ----------
  async function signUp(name, email, password) {
    if (!isFirebaseConfigured) return notConfiguredResult;
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(credential.user, { displayName: name.trim() }); // save the name on the account
      setUser({ uid: credential.user.uid, name: name.trim(), email: credential.user.email });
      return { ok: true };
    } catch (error) {
      return { ok: false, message: friendlyAuthError(error) };
    }
  }

  async function logIn(email, password) {
    if (!isFirebaseConfigured) return notConfiguredResult;
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { ok: true }; // onAuthStateChanged above sets the user
    } catch (error) {
      return { ok: false, message: friendlyAuthError(error) };
    }
  }

  async function logOut() {
    await signOut(auth); // onAuthStateChanged above clears the user
  }

  // ---------- Favourites ----------
  function isFavorite(recipeId) {
    return favoriteIds.includes(recipeId);
  }

  // Add the recipe if it is not a favourite yet, otherwise remove it.
  function toggleFavorite(recipeId) {
    if (!user) return;
    const updated = isFavorite(recipeId)
      ? favoriteIds.filter((id) => id !== recipeId)
      : [...favoriteIds, recipeId];
    setFavoriteIds(updated);                         // update the screen instantly
    saveData(KEYS.favoritesFor(user.uid), updated);  // cache on the phone
    setDoc(doc(db, 'users', user.uid), { favoriteIds: updated }, { merge: true }) // save in Firebase
      .catch((error) => console.log('Could not save favourites to Firestore:', error.message));
  }

  const value = { user, loading, favoriteIds, signUp, logIn, logOut, isFavorite, toggleFavorite };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
