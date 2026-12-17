// helpers.js - small helper functions used by more than one screen.
import { recipes } from '../data/recipes';

export function getRecipeById(id) {
  return recipes.find((recipe) => recipe.id === id);
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const cookingQuotes = [
  'Cooking is love made visible.',
  'Great meals begin with a little patience.',
  'Every great cook started as a beginner.',
  'Good food is the foundation of happiness.',
  'Taste as you go, and trust your nose.',
  'Today is a good day to cook something new.',
  'A pinch of courage makes every dish better.',
];

// Same quote for the whole day, a different one tomorrow.
export function getQuoteOfTheDay() {
  const dayNumber = Math.floor(Date.now() / 86400000);
  return cookingQuotes[dayNumber % cookingQuotes.length];
}

// Turns 75 into "1 h 15 min", and 20 into "20 min".
export function formatTime(minutes) {
  if (minutes === 0) return 'No cooking';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}
