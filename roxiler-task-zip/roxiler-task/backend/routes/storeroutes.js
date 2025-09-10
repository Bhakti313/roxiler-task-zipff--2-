const express = require("express");
const {
  createStore,
  getAllStores,
  getStoreById
} = require("../controllers/storecontroller");
const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

const router = express.Router();

// Add new store (Admin only)
router.post("/", authMiddleware, roleMiddleware(["admin"]), createStore);

// Get all stores (Anyone logged in can view)
router.get("/", authMiddleware, getAllStores);

// Get single store details
router.get("/:id", authMiddleware, getStoreById);

module.exports = router;