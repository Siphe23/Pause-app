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
| 4 | Firebase Authentication + profiles | Next |
| 5 | Households, invitations, permissions | |
| 6 | Tasks, calendar, goals, notifications | |
| 7 | PAUSE HER voice companion | |
| 8 | PAUSE HOME AI suggestions | |
| 9 | PAUSE BUDDY + caregiver controls | |
| 10 | Privacy controls, security rules, validation | |
| 11 | Hackathon demo + Home Station | |
| 12 | Testing + deployment | |
