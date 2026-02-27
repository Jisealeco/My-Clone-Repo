const express = require("express");
const Order = require("../../models/order.model");
const Product = require("../../models/product.model");
const { protect, authorize } = require("../../middleware/auth.middleware");

const router = express.Router();

// Buyer places order
router.post("/", protect, authorize("buyer"), async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);

  if (!product)
    return res.status(404).json({ message: "Product not found" });

  if (product.quantityAvailable < quantity)
    return res.status(400).json({ message: "Not enough stock" });

  const totalPrice = product.price * quantity;

  // Reduce stock
  product.quantityAvailable -= quantity;

  if (product.quantityAvailable === 0) {
    product.status = "Out of Stock";
  }

  await product.save();

  const order = await Order.create({
    buyer: req.user.id,
    product: productId,
    quantity,
    totalPrice
  });

  res.json(order);
});

// Get my orders
router.get("/my-orders", protect, authorize("buyer"), async (req, res) => {
  const orders = await Order.find({ buyer: req.user.id })
    .populate("product");

  res.json(orders);
});

// Admin updates order status
router.put("/:id/status", protect, authorize("admin"), async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(order);
});

module.exports = router;