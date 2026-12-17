// storage.js - tiny helpers around AsyncStorage.
// AsyncStorage only saves text, so we convert with JSON.stringify / JSON.parse.
import AsyncStorage from '@react-native-async-storage/async-storage';

// The "keys" (names) under which we save things on the phone.
// Favourites are cached on the phone per user: 'rasoi_favorites_<userId>'.
// (The main copy lives in Firebase; this cache makes the app fast and works offline.)
export const KEYS = {
  favoritesFor: (userId) => 'rasoi_favorites_' + userId,
};

// Save any value (object, array, string...)
export async function saveData(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log('Could not save', key, error);
  }
}

// Read a value. If nothing is saved (or reading fails) we return defaultValue.
export async function loadData(key, defaultValue) {
  try {
    const text = await AsyncStorage.getItem(key);
    return text === null ? defaultValue : JSON.parse(text);
  } catch (error) {
    console.log('Could not load', key, error);
    return defaultValue;
  }
}
