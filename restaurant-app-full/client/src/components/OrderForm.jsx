import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { placeOrder } from "../api.js";

export default function OrderForm() {
  const { state } = useLocation();
  const item = state?.item;

  const [form, setForm] = useState({
    customerName: "",
    mobile: "",
    foodItem: item?.name || "",
    quantity: 1,
    address: "",
  });
  const [placed, setPlaced] = useState(null);
  const [error, setError] = useState("");

  const price = item?.price || 0;
  const total = (price * Number(form.quantity || 0)).toFixed(2);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const saved = await placeOrder({
        ...form,
        quantity: Number(form.quantity),
        totalAmount: Number(total),
      });
      setPlaced(saved);
    } catch (err) {
      setError("Could not place order. Please try again.");
    }
  };

  if (!item) {
    return (
      <section className="panel">
        <p>Please choose a food item from the <Link to="/menu">menu</Link> first.</p>
      </section>
    );
  }

  if (placed) {
    return (
      <section className="panel success">
        <h2>Order Placed Successfully!</h2>
        <p>Thank you, <b>{placed.customerName}</b>.</p>
        <p>{placed.quantity} x {placed.foodItem} | Total: ${Number(placed.totalAmount).toFixed(2)}</p>
        <p>Order ID: {placed._id}</p>
        <Link className="btn" to="/menu">Back to Menu</Link>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>Place Your Order</h2>
      <form className="order-form" onSubmit={handleSubmit}>
        <label>Customer Name
          <input name="customerName" value={form.customerName} onChange={handleChange} required />
        </label>
        <label>Mobile Number
          <input name="mobile" value={form.mobile} onChange={handleChange} pattern="[0-9]{10}" title="Enter a 10 digit number" required />
        </label>
        <label>Food Item
          <input name="foodItem" value={form.foodItem} readOnly />
        </label>
        <label>Quantity
          <input type="number" min="1" name="quantity" value={form.quantity} onChange={handleChange} required />
        </label>
        <label>Delivery Address
          <textarea name="address" rows="3" value={form.address} onChange={handleChange} required />
        </label>

        <p className="total">Total Amount = ${price.toFixed(2)} x {form.quantity || 0} = <b>${total}</b></p>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Place Order</button>
      </form>
    </section>
  );
}
