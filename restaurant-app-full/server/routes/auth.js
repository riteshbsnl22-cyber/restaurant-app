const express = require("express");
const crypto = require("crypto");
const User = require("../models/User");
const { signToken, verifyToken } = require("../utils/token");
const router = express.Router();

const hashPassword = (password, salt) => crypto.scryptSync(password, salt, 64).toString("hex");
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email });

// REGISTER a new user (password is hashed before it is stored)
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ error: "Name, email and a password of at least 8 characters are required." });
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    const salt = crypto.randomBytes(16).toString("hex");
    const user = await User.create({ name, email, salt, passwordHash: hashPassword(password, salt) });
    res.status(201).json({ token: signToken({ id: user._id }), user: publicUser(user) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// LOGIN an existing user
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || "").toLowerCase() });
  const ok = user && crypto.timingSafeEqual(
    Buffer.from(user.passwordHash, "hex"),
    Buffer.from(hashPassword(String(password || ""), user.salt), "hex")
  );
  if (!ok) return res.status(401).json({ error: "Invalid email or password." });
  res.json({ token: signToken({ id: user._id }), user: publicUser(user) });
});

// CURRENT user (requires "Authorization: Bearer <token>")
router.get("/me", async (req, res) => {
  const payload = verifyToken((req.headers.authorization || "").replace("Bearer ", ""));
  if (!payload) return res.status(401).json({ error: "Authentication required." });
  const user = await User.findById(payload.id);
  if (!user) return res.status(401).json({ error: "Authentication required." });
  res.json(publicUser(user));
});

module.exports = router;
