// firebaseConfig.js - YOUR Firebase project's settings go here.
// Get them from: Firebase Console -> Project settings -> Your apps -> Web app (</>) -> "firebaseConfig".
// (See README.md, section "Firebase setup", for the exact clicks.)
// These keys are NOT secret passwords - Firebase security comes from the Auth + Firestore rules.
export const firebaseConfig = {
  apiKey: "AIzaSyBvq6hyhR8YriZU-R8rfyjJsRLIwdG4CU8",
  authDomain: "recipefinderapp-e4d1b.firebaseapp.com",
  projectId:"recipefinderapp-e4d1b",
  storageBucket: "recipefinderapp-e4d1b.firebasestorage.app",
  messagingSenderId: "407255622319",
  appId: "1:407255622319:web:c4de2a8abfa991f679aa5a",
};

// true once you have replaced the PASTE_... placeholders above.
export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith('PASTE_');
