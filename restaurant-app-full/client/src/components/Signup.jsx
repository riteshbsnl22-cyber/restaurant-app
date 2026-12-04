import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api.js";
import { saveUser } from "../auth.js";

export default function Signup({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    try {
      const { token, user } = await registerUser({ name: form.name, email: form.email, password: form.password });
      const session = { ...user, token };
      saveUser(session);
      onAuth(session);
      navigate("/account");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel">
      <h2>Create Your Account</h2>
      <form className="order-form" onSubmit={handleSubmit}>
        <label>Full Name
          <input name="name" placeholder="Your full name" value={form.name} onChange={handleChange} required />
        </label>
        <label>Email Address
          <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
        </label>
        <label>Password
          <input type="password" name="password" placeholder="At least 8 characters" value={form.password} onChange={handleChange} required />
        </label>
        <label>Confirm Password
          <input type="password" name="confirm" placeholder="Enter your password again" value={form.confirm} onChange={handleChange} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Create Account</button>
        <p className="auth-note">Already have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </section>
  );
}
