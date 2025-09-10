const Rating = require("../models/rating");

// Submit rating
exports.addRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    const newRating = await Rating.create({
      userId: req.user.id,
      storeId,
      rating
    });

    res.status(201).json(newRating);
  } catch (error) {
    res.status(500).json({ message: "Failed to add rating", error: error.message });
  }
};

// Update rating
exports.updateRating = async (req, res) => {
  try {
    const { rating } = req.body;
    const userId = req.user.id;

    const existingRating = await Rating.findOne({ where: { id: req.params.id, userId } });
    if (!existingRating) return res.status(404).json({ message: "Rating not found" });

    existingRating.rating = rating;
    await existingRating.save();

    res.json({ message: "Rating updated successfully", existingRating });
  } catch (error) {
    res.status(500).json({ message: "Failed to update rating", error: error.message });
  }
};

// Get ratings for a store (store owner dashboard)
exports.getRatingsByStore = async (req, res) => {
  try {
    const ratings = await Rating.findAll({ where: { storeId: req.params.storeId } });
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch ratings", error: error.message });
  }
};