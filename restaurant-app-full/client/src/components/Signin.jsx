import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api.js";
import { saveUser } from "../auth.js";

export default function Signin({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { token, user } = await loginUser(form);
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
      <h2>Sign In</h2>
      <form className="order-form" onSubmit={handleSubmit}>
        <label>Email Address
          <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
        </label>
        <label>Password
          <input type="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Sign In</button>
        <p className="auth-note">New to What's Fare Fair? <Link to="/signup">Create an account</Link></p>
      </form>
    </section>
  );
}
