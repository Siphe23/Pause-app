// Firebase Admin is server-only. Provide a service-account JSON path through
// GOOGLE_APPLICATION_CREDENTIALS; never place this file in the React app.
const admin = require("firebase-admin");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    projectId: process.env.FIREBASE_PROJECT_ID || "pause-app-a7a06",
  });
}

module.exports = admin;
