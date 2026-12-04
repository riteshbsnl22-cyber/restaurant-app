const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    mobile: { type: String, required: true },
    foodItem: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    address: { type: String, required: true },
    totalAmount: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema, "orders");
