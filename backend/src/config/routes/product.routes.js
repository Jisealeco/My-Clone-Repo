const express = require("express");
const Product = require("../../models/product.model");
const { protect, authorize } = require("../../middleware/auth.middleware");

const router = express.Router();

// Farmer creates product from harvest
router.post("/", protect, authorize("farmer"), async (req, res) => {
  const product = await Product.create({
    ...req.body,
    farmer: req.user.id
  });

  res.json(product);
});

// Get all products (public marketplace)
router.get("/", async (req, res) => {
  const products = await Product.find()
    .populate("farmer", "name")
    .populate("harvest");

  res.json(products);
});

// Update product price or quantity
router.put("/:id", protect, authorize("farmer"), async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(product);
});

// Delete product
router.delete("/:id", protect, authorize("farmer", "admin"), async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product removed" });
});

module.exports = router;