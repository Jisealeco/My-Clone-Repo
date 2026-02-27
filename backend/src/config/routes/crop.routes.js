const express = require("express");
const Crop = require("../../models/crop.model");
const { protect, authorize } = require("../../middleware/auth.middleware");

const router = express.Router();

// crop (Farmer only)
router.post("/", protect, authorize("farmer"), async (req, res) => {
  const crop = await Crop.create(req.body);
  res.json(crop);
});

// All crops
router.get("/", protect, async (req, res) => {
  const crops = await Crop.find().populate("farm");
  res.json(crops);
});

// crop status
router.put("/:id/status", protect, authorize("farmer"), async (req, res) => {
  const crop = await Crop.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(crop);
});

module.exports = router;