const express = require("express");
const Farm = require("../../models/farm.model");
const { protect, authorize } = require("../../middleware/auth.middleware");

const router = express.Router();

// Only farmer can create farm
router.post("/", protect, authorize("farmer"), async (req, res) => {
  const farm = await Farm.create({
    ...req.body,
    farmer: req.user.id
  });

  res.json(farm);
});

router.get("/", protect, async (req, res) => {
  const farms = await Farm.find().populate("farmer", "name email");
  res.json(farms);
});

module.exports = router;