const express = require("express");
const Transport = require("../../models/transport.model");
const { protect, authorize } = require("../../middleware/auth.middleware");

const router = express.Router();

// transport record
router.post("/", protect, authorize("admin", "farmer"), async (req, res) => {
  const transport = await Transport.create(req.body);
  res.json(transport);
});

// transport status
router.put("/:id/status", protect, async (req, res) => {
  const transport = await Transport.findByIdAndUpdate(
    req.params.id,
    {
      status: req.body.status,
      currentLocation: req.body.currentLocation
    },
    { new: true }
  );
  res.json(transport);
});

// All transport records
router.get("/", protect, async (req, res) => {
  const records = await Transport.find()
    .populate({
      path: "harvest",
      populate: { path: "crop" }
    });

  res.json(records);
});

module.exports = router;