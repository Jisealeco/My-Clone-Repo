const mongoose = require("mongoose");

const harvestSchema = new mongoose.Schema({
  crop: { type: mongoose.Schema.Types.ObjectId, ref: "Crop", required: true },
  harvestDate: { type: Date, default: Date.now },
  quantity: { type: Number, required: true },
  qualityGrade: {
    type: String,
    enum: ["A", "B", "C"],
    required: true
  },
  storageLocation: String
}, { timestamps: true });

module.exports = mongoose.model("Harvest", harvestSchema);