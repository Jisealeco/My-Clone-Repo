const express = require("express");
const { protect, authorize } = require('../../middleware/auth.middleware');

const Harvest = require('../../models/harvest.model');

const router = express.Router();

// Record harvest
router.post("/", protect, authorize("farmer"), async (req, res) => {
  try {
    const harvest = await Harvest.create(req.body);
    res.status(201).json(harvest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/", protect, async (req, res) => {
  try {
    const records = await Harvest.find().populate({
      path: "crop",
      populate: { path: "farm" }
    });
    res.json(records);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;