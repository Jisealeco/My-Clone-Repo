const mongoose = require("mongoose");

const transportSchema = new mongoose.Schema({
  harvest: { type: mongoose.Schema.Types.ObjectId, ref: "Harvest", required: true },
  driverName: String,
  vehicleNumber: String,
  departureTime: Date,
  arrivalTime: Date,
  status: {
    type: String,
    enum: ["Preparing", "In Transit", "Delivered"],
    default: "Preparing"
  },
  currentLocation: String
}, { timestamps: true });

module.exports = mongoose.model("Transport", transportSchema);