const express = require("express");
const Order = require("../models/Order");
const Customer = require("../models/Customer");
const router = express.Router();

// CREATE an order (also stores / updates the customer)
router.post("/", async (req, res) => {
  try {
    const { customerName, mobile, address, foodItem, quantity, totalAmount } = req.body;

    await Customer.findOneAndUpdate(
      { mobile },
      { name: customerName, mobile, address },
      { upsert: true, new: true }
    );

    const order = await Order.create({ customerName, mobile, address, foodItem, quantity, totalAmount });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ all customer orders
router.get("/", async (req, res) => {
  res.json(await Order.find().sort({ createdAt: -1 }));
});

// UPDATE an order
router.put("/:id", async (req, res) => {
  res.json(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// DELETE an order
router.delete("/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Order deleted" });
});

module.exports = router;
