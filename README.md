# Nexus Brother Hub

Personal tracker for a 14-year-old student balancing school, Muay Thai, Axioma work, food habits, todos, notes, and honest daily evaluation.

## Stack

- React + Vite + JSX
- Firebase Auth with Google sign-in
- Firestore for user data
- Zustand for app state
- Recharts for graphs
- React Router for pages
- date-fns for dates

## Install

```bash
npm install firebase zustand recharts react-router-dom date-fns
npm run dev
```

Production build:

```bash
npm run build
```

## Firebase Env Fields

Create `.env` locally:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

Get these from Firebase Console:

1. Create a Firebase project.
2. Add a Web app.
3. Copy the Firebase config object.
4. Enable Authentication -> Google sign-in.
5. Enable Firestore Database.

In Vercel, add the same six values in Project Settings -> Environment Variables.

If the env vars are missing, the app shows a local preview mode. Preview changes stay in memory and are not saved.

## Suggested Firestore Rules

Use test mode only while building. Before real use, lock data to the signed-in user:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Data Shape

```txt
users/{uid}/days/{yyyy-MM-dd}
  date
  morning
    sleepHours
    sleepQuality
    sleepIssue
    morningMood
    plan
    axiomaPriority
  evening
    energy
    energyIssue
    focus
    focusIssue
    discipline
    disciplineIssue
    foodQuality
    sodaJunk
    waterGlasses
    eveningMood
    notes
  todos[]

users/{uid}/axiomaTasks/{taskId}
  title
  lane
  type
  priority
  status
  deadline
  notes

users/{uid}/muayThaiLogs/{yyyy-MM-dd}
  effort
  technique
  conditioning
  recovery
  notes

users/{uid}/profile/main
  displayName
  goal
  school
  training
```

## File Structure

```txt
src/
  App.jsx
  firebase.js
  main.jsx
  styles.css
  components/
    Graphs.jsx
    Layout.jsx
    ProtectedRoute.jsx
    Rating.jsx
    SegmentedControl.jsx
    TodoList.jsx
  data/
    axioma.js
    feedback.js
    rules.js
    schedule.js
  pages/
    Axioma.jsx
    Dashboard.jsx
    Evening.jsx
    Login.jsx
    Morning.jsx
    MuayThai.jsx
    Profile.jsx
    Rules.jsx
  store/
    authStore.js
    trackerStore.js
```
