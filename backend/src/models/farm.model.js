const mongoose = require("mongoose");

const farmSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  location: String,
  size: Number
});

module.exports = mongoose.model("Farm", farmSchema);