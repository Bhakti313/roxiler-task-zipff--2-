const express = require("express");
const {
  addRating,
  updateRating,
  getRatingsByStore
} = require("../controllers/ratingcontroller");
const authMiddleware = require("../middleware/authmiddleware");

const router = express.Router();

// Submit a rating (Normal User)
router.post("/", authMiddleware, addRating);

// Update rating (Normal User can update their own rating)
router.put("/:id", authMiddleware, updateRating);

// Get ratings for a store (Store owner dashboard)
router.get("/store/:storeId", authMiddleware, getRatingsByStore);

module.exports = router;