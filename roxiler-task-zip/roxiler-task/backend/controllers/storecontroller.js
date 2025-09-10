const Store = require("../models/store");
const Rating = require("../models/rating");

// Add new store (Admin only)
exports.createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: "Failed to create store", error: error.message });
  }
};

// Get all stores (search by name/address)
exports.getAllStores = async (req, res) => {
  try {
    const { name, address } = req.query;
    const where = {};
    if (name) where.name = name;
    if (address) where.address = address;

    const stores = await Store.findAll({ where, include: [Rating] });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stores", error: error.message });
  }
};

// Get single store details (with ratings)
exports.getStoreById = async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id, { include: [Rating] });
    if (!store) return res.status(404).json({ message: "Store not found" });
    res.json(store);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch store", error: error.message });
  }
};