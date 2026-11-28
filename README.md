# Pause App

**PAUSE** — Your responsibilities matter. But so do you.

An AI-powered family support, household management and women's empowerment app.

## The two folders

Keep both folders side by side (for example in your Documents folder):

```
Documents/
├── pause-app/          THE APP — React (Create React App). What users see and use.
│   ├── public/         index.html, manifest.json, favicon.svg, app icons
│   └── src/
│       ├── index.js        Starts the app
│       ├── App.js          All page routes
│       ├── config/         navigation.js — the pages in the menus
│       ├── context/        ProfileContext.js — remembers onboarding answers
│       ├── styles/         global.css, buddy.css, onboarding.css
│       ├── components/
│       │   ├── layout/     AppShell.js — top bar, bottom tabs, side menu
│       │   └── ui/         Logo, BuddyCharacter, PageHeader, EmptyState, PasswordInput, ChipGroup
│       └── pages/          One file per screen
│           └── onboarding/ The setup steps after sign-up
│
└── pause-server/       THE BACKEND — Node.js + Express. Keeps AI keys secret.
    └── src/
        ├── index.js        Server setup + security
        └── routes/         health.js (more routes added per phase)
```

## Brand

| Colour | Hex | Used for |
|---|---|---|
| Primary purple | #7546B8 | Buttons, active navigation, key actions |
| Deep purple | #4B2D73 | Gradients, logo |
| Soft lavender | #F0EAFE | Cards, highlights, supportive messages |
| Warm cream | #FFF9F0 | Page backgrounds |
| White | #FFFFFF | Cards |
| Main text | #292333 | Body text |
| Secondary text | #766D80 | Supporting text |
| Success green | #278653 | Completed tasks, progress |
| Soft blue | #E8F3FF | Buddy, info highlights |

Logo: a heart holding two rounded pause bars — `src/components/ui/Logo.js`.

## Firebase setup

The React app now uses Firebase Authentication and Cloud Firestore for adult accounts and personal profiles.

1. In Firebase Console, open project `pause-app-a7a06`.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Cloud Firestore** database.
4. Copy `.env.example` to `.env` in `pause-app/`. It contains the web-app configuration supplied for this project.
5. In Firestore **Rules**, publish the contents of `firestore.rules`.
6. Install dependencies with `npm install` in `pause-app/` and start the app.

The current Firestore rules permit a signed-in user to access only `/users/{their own uid}`. Household, task, calendar and child-profile collections are intentionally denied until their data model and role-based rules have been designed and tested. Do not loosen the rules to `allow read, write: if true`.

### Backend token verification

The Express backend has a protected `GET /api/me` endpoint. It expects `Authorization: Bearer <Firebase ID token>` and verifies the token with Firebase Admin.

For the backend:
1. Create/download a Firebase service-account JSON from **Project settings → Service accounts**.
2. Keep it outside the source tree and never commit it.
3. Copy `pause-server/.env.example` to `pause-server/.env`.
4. Set `GOOGLE_APPLICATION_CREDENTIALS` to the absolute path of that JSON file.
5. Set `FIREBASE_PROJECT_ID=pause-app-a7a06`, then run `npm install` and `npm run dev` in `pause-server/`.

The service-account file is a private server credential. Never put it in `pause-app/`, a browser bundle, GitHub, or a shared ZIP.

## Run it

You need **Node.js 18 or newer** (https://nodejs.org — the "LTS" version).

**Terminal 1 — backend**
```bash
cd pause-server
npm install
npm run dev
```
Check: open http://localhost:5000/api/health → you should see `"status":"ok"`.

**Terminal 2 — the app**
```bash
cd pause-app
npm install
npm start
```
Opens at http://localhost:3000. On your phone (same Wi-Fi), open the "On Your Network" address that `npm start` prints.

## Phase status

| Phase | What | Status |
|---|---|---|
| 1 | Project structure | ✅ Done |
| 2 | Design system, logo, navigation, responsive layouts | ✅ Done |
| 3 | Onboarding flow | ✅ Done |
| 4 | Firebase Authentication + Firestore personal profiles | Integrated in this update; configure Firebase Console to test |
| 5 | Households, invitations, permissions | |
| 6 | Tasks, calendar, goals, notifications | |
| 7 | PAUSE HER voice companion | |
| 8 | PAUSE HOME AI suggestions | |
| 9 | PAUSE BUDDY + caregiver controls | |
| 10 | Privacy controls, security rules, validation | |
| 11 | Hackathon demo + Home Station | |
| 12 | Testing + deployment | |
