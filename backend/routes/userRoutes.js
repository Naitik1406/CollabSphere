
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getUserProfile, updateUserProfile } = require("../controllers/UserController");

// Protected profile route
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

module.exports = router;
