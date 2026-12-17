# 🍲 RASOI – Recipe Finder App

A beginner-friendly recipe app built with **React Native + Expo (JavaScript)**.
Browse 31 Indian recipes, search by name or ingredient, filter by category and time,
read step-by-step instructions, and save favourites that stay after you close the app.

## Features
- **Login / Sign up / Logout** with **Firebase Authentication** (email + password)
- **Home** dashboard: greeting, search, cooking thought of the day, categories, quick access, popular and recently added recipes
- **Categories**: Breakfast, Lunch, Dinner, Snacks, Desserts, Vegetarian, Non-Vegetarian
- **Search** by recipe name or ingredient + filter by category and preparation time + "no results" message + clear button
- **Recipe details**: description, prep/cook time, difficulty, servings, ingredients, numbered steps, Add/Remove favourite
- **My Favorites** saved per user in **Firebase Firestore** (and cached on the phone with AsyncStorage, so they load fast and survive restarts)
- **Profile**: name, email, favourite count, app info, logout
- Light theme, bottom tab navigation, form validation, empty states

## Tech stack (and why each piece is here)
| Tool | Why |
|---|---|
| React Native + Expo | Build the Android app in JavaScript and test it instantly in Expo Go |
| React Navigation (`native`, `native-stack`, `bottom-tabs`) | Moving between screens + the bottom tab bar |
| `react-native-screens`, `react-native-safe-area-context` | Required by React Navigation; also keep content out of the status/navigation bars |
| `firebase` | Firebase Authentication (login) + Firestore (cloud database for favourites) |
| `@react-native-async-storage/async-storage` | Keeps the user logged in and caches favourites on the phone |
| `@expo/vector-icons` | The icons in the bottom tab bar |
| `expo-status-bar` | Controls the Android status bar |

No Redux, TypeScript, custom backend server or CSS libraries are used. Firebase is the backend (we write no server code). Shared data uses React's built-in **Context**.

## Folder structure
```
RecipeFinderApp/
├── assets/                  Put your own images/icons here (empty for now)
├── src/
│   ├── components/          Small reusable pieces of UI
│   │   ├── AppButton.js       the standard button (primary / outline / danger)
│   │   ├── AppInput.js        labelled text input with an error message
│   │   ├── Chip.js            rounded filter button
│   │   ├── EmptyState.js      "nothing here" message
│   │   ├── RecipeCard.js      recipe card used in all lists
│   │   ├── RecipeImage.js     recipe picture (photo, or emoji tile fallback)
│   │   └── SearchBar.js       search box with ✕ clear button
│   ├── screens/             One file per screen
│   │   ├── AuthScreen.js      login + sign up
│   │   ├── HomeScreen.js      dashboard
│   │   ├── SearchScreen.js    search + filters
│   │   ├── CategoryRecipesScreen.js  recipes of one category
│   │   ├── RecipeDetailsScreen.js    full recipe
│   │   ├── FavoritesScreen.js
│   │   └── ProfileScreen.js
│   ├── navigation/
│   │   ├── RootNavigator.js   loading → login screen OR the app
│   │   └── TabNavigator.js    the bottom tabs
│   ├── data/
│   │   ├── recipes.js         the 31 recipes (our "database")
│   │   └── categories.js      the 7 categories
│   ├── utils/               Logic with no UI
│   │   ├── AppContext.js      logged-in user + favourites shared by all screens (talks to Firebase)
│   │   ├── firebase.js        starts Firebase, exports auth + db
│   │   ├── firebaseConfig.js  YOUR Firebase keys go here
│   │   ├── storage.js         save/load helpers for AsyncStorage (favourites cache)
│   │   ├── searchRecipes.js   the search + filter function
│   │   ├── validation.js      form checks
│   │   └── helpers.js         greeting, quote of the day, time formatting
│   └── styles/              theme.js (colours/spacing) + one style file per screen
├── App.js                   Root: providers + navigation
├── index.js                 Expo entry point (registers App)
├── app.json                 App name/settings
├── package.json             Dependencies
└── README.md
```

## How the app works (workflow)
1. App starts → Firebase tells `AppContext` whether someone is logged in (spinner shows meanwhile).
2. Nobody logged in → `AuthScreen`. Valid login/sign-up → Firebase sets the user → `RootNavigator` automatically switches to the tabs.
3. Tabs: **Home · Search · Favorites · Profile**. Tapping a recipe opens `RecipeDetails` (a stack screen on top of the tabs).
4. Tapping ♡ calls `toggleFavorite(id)` → updates the screen, caches on the phone, and saves to Firestore (`users/<userId>` → `favoriteIds`).
5. Logout signs out of Firebase. Logging in on any phone loads that user's favourites from Firestore.

## Run it – VS Code + Expo Go
**1. Install Node.js** (LTS version) from https://nodejs.org. Check in a terminal: `node -v` and `npm -v`.
**2. Install VS Code** from https://code.visualstudio.com.
**3. Extract the ZIP** (right-click → Extract All) and open the `RecipeFinderApp` folder in VS Code (*File → Open Folder*).
**4. Open the terminal** in VS Code (*Terminal → New Terminal*) and run:
```bash
npm install
npx expo install --fix
```
`npm install` downloads the libraries. `expo install --fix` makes sure every package matches your Expo version.
**5. Install "Expo Go"** from the Google Play Store on your Android phone.
**6. Start the app:**
```bash
npx expo start
```
A QR code appears. Open **Expo Go → Scan QR code** and scan it. Your phone and computer must be on the **same Wi-Fi**.
Edit any file, save, and the app reloads by itself.

### Troubleshooting
| Problem | Fix |
|---|---|
| Phone can't connect / timeout | Same Wi-Fi? Try `npx expo start --tunnel` (it will offer to install a helper) |
| "Project is incompatible with this version of Expo Go" | Update Expo Go, then run `npx expo install expo@latest` and `npx expo install --fix` |
| Red error about a missing package | Run `npm install` again in the project folder |
| "Firebase is not set up yet" | Fill in `src/utils/firebaseConfig.js` (see Firebase setup) |
| `auth/operation-not-allowed` | Enable Email/Password in Firebase Authentication |
| Favourites do not save to the cloud | Check the Firestore rules above are published; read the console log for "permission-denied" |
| Strange cache errors | `npx expo start --clear` |
| `npm` not recognised | Reinstall Node.js and restart VS Code |
| Port already in use | Press `Y` to use another port |
| PowerShell blocks scripts (Windows) | Use *Command Prompt* terminal in VS Code instead |

## Firebase setup (do this once, ~5 minutes)
The app will show "Firebase is not set up yet" on login until you finish these steps.

1. Go to https://console.firebase.google.com → **Add project** → give it a name (Google Analytics can be off).
2. **Authentication**: left menu *Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save*.
3. **Firestore**: *Build → Firestore Database → Create database* → choose a location near you → start in **production mode** → Enable.
4. **Security rules**: Firestore → *Rules* tab → replace everything with the rules below → **Publish**. They let each user read/write only their own document.
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
5. **Get your keys**: Project settings (gear icon) → *General* → scroll to **Your apps** → click the **Web** icon `</>` → register the app (any nickname) → copy the `firebaseConfig` values.
6. Paste them into `src/utils/firebaseConfig.js`, replacing every `PASTE_...`.
7. Restart: `npx expo start --clear`, then sign up in the app. You should see the user in *Authentication → Users*, and after adding a favourite, a `users` collection in Firestore.

Notes: the `apiKey` in this file is not a secret – your Auth and Firestore rules protect the data. Still, do not make your repository's security depend on hiding it.
Firebase's free plan (Spark) is enough for a project like this.

## Recipe images
Each recipe shows an **emoji tile** by default so an image can never be broken. To use real photos, add an `image` link to a recipe in `src/data/recipes.js`:
```js
{ id: 1, name: 'Poha', image: 'https://your-photo-link.jpg', ... }
```
If a link fails to load, the emoji tile is shown automatically. You can also put pictures in `assets/` and use `require('../../assets/poha.jpg')` – then change `RecipeImage.js` to `source={recipe.image}`.

## Upload to GitHub
1. Create an account at https://github.com, click **New repository**, name it `rasoi-recipe-finder`, leave "Add README" **unticked**, click **Create**.
2. Install Git from https://git-scm.com. In the VS Code terminal (inside the project folder):
```bash
git init
git add .
git commit -m "Initial commit: RASOI Recipe Finder app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rasoi-recipe-finder.git
git push -u origin main
```
3. GitHub may ask you to sign in in the browser the first time.
4. The included `.gitignore` already keeps `node_modules/`, `.expo/`, `dist/` and secret files out of GitHub. Check with `git status` that `node_modules` is not listed.

Later changes: `git add .` → `git commit -m "describe change"` → `git push`.

## Presentation / interview talking points
- **Why Expo?** Fastest setup for beginners; test on a real phone with no Android Studio.
- **Why Context instead of Redux?** Only two pieces of shared data (user, favourites) – Context is built into React and enough.
- **Where is the data?** Recipes: a local JS array. Users: Firebase Authentication. Favourites: Firestore, cached with AsyncStorage on the phone.
- **Why Firebase?** It gives real login and a cloud database without writing or hosting a server (Backend-as-a-Service). Security is enforced by Firestore rules.
- **How does search work?** `filterRecipes()` in `utils/searchRecipes.js` checks name/ingredients, category and prep time together.
- **How does login switch screens?** `RootNavigator` renders different screens depending on whether `user` exists.
- **Limitations (be honest!):** recipes are still a static local file (not in Firestore); no password-reset or email-verification screen yet; favourites need internet to sync (they work from the cache offline).

## Ideas to extend
Forgot-password screen (`sendPasswordResetEmail`), moving recipes into Firestore, shopping list, dark theme, serving-size calculator, adding your own recipes, real photos, a backend API.
