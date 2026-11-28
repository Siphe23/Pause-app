const admin = require("../firebaseAdmin");

module.exports = async function requireFirebaseAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const match = header.match(/^Bearer (.+)$/i);
  if (!match) return res.status(401).json({ error: "Authentication required." });
  try {
    req.firebaseUser = await admin.auth().verifyIdToken(match[1]);
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired authentication token." });
  }
};
