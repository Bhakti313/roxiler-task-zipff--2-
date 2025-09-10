const express = require("express");
const {
  getAllUsers,
  getUserById,
  updatePassword
} = require("../controllers/userController");
const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

const router = express.Router();

// Get all users (Admin only)
router.get("/", authMiddleware, roleMiddleware(["admin"]), getAllUsers);

// Get a single user (Admin or self)
router.get("/:id", authMiddleware, getUserById);

// Update password (Logged in user)
router.put("/update-password", authMiddleware, updatePassword);

module.exports = router;