const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// CREATE ORDER
router.post("/create", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL ORDERS
router.get("/", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// ADD PAYMENT
router.put("/pay/:id", async (req, res) => {
  try {
    const { amount } = req.body;

    const order = await Order.findById(req.params.id);

    order.paidAmount += amount;

    // Update payment status
    if (order.paidAmount >= order.totalAmount) {
      order.paymentStatus = "Completed";
    } else if (order.paidAmount > 0) {
      order.paymentStatus = "Partial";
    }

    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;