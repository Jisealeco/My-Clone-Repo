const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  harvest: { type: mongoose.Schema.Types.ObjectId, ref: "Harvest" },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantityAvailable: { type: Number, required: true },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: {
    type: String,
    enum: ["Available", "Out of Stock"],
    default: "Available"
  }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);