const express = require("express");
const router = express.Router();
const requireFirebaseAuth = require("../middleware/requireFirebaseAuth");

router.get("/", requireFirebaseAuth, (req, res) => {
  res.json({
    uid: req.firebaseUser.uid,
    email: req.firebaseUser.email || null,
    emailVerified: Boolean(req.firebaseUser.email_verified),
  });
});

module.exports = router;
