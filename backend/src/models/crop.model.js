const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({
  farm: { type: mongoose.Schema.Types.ObjectId, ref: "Farm", required: true },
  cropType: { type: String, required: true },
  plantingDate: { type: Date, required: true },
  expectedHarvestDate: Date,
  status: {
    type: String,
    enum: ["Planted", "Growing", "Ready for Harvest"],
    default: "Planted"
  }
}, { timestamps: true });

module.exports = mongoose.model("Crop", cropSchema);