// routes/orderRoute.js
const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// Place new order
router.post("/", async (req, res) => {
  try {
    console.log("👉 Incoming order:", req.body);

    const { userId, items, total, delivery, paymentMode } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({
        error: "Bad Request - Missing userId or items",
        received: req.body,
      });
    }

    const order = await Order.create({
      userId,
      items,
      totalAmount: total,   // 👈 map correctly
      delivery,
      paymentMode,
    });

    res.status(201).json(order);
  } catch (err) {
    console.error("❌ Order error:", err);
    res.status(400).json({ error: err.message });
  }
});


// Get all orders for a user
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Get orders error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
