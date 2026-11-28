// A simple "are you alive?" check. Visit /api/health to test the server.
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ status: "ok", service: "pause-server", time: new Date().toISOString() });
});

module.exports = router;
