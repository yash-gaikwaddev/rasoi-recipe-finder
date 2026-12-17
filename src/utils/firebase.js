// firebase.js - starts Firebase once and exports the two services we use:
//   auth -> login / signup / logout
//   db   -> Firestore database (we store each user's favourite recipe ids)
import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { firebaseConfig } from './firebaseConfig';

const app = initializeApp(firebaseConfig);

// Persistence = Firebase remembers the logged-in user after the app is closed.
let auth;
try {
  auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
} catch (error) {
  // Happens on "fast refresh" when auth was already created - just reuse it.
  auth = getAuth(app);
}

export { auth };
export const db = getFirestore(app);
