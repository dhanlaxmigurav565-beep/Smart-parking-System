const express = require("express");
const router = express.Router();

const { login, register } = require("../controllers/userController");

// ✅ ADD THIS
router.post("/register", register);

// Already exists
router.post("/login", login);

module.exports = router;
