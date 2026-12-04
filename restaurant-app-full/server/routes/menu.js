const express = require("express");
const Menu = require("../models/Menu");
const router = express.Router();

// READ all menu items
router.get("/", async (req, res) => {
  res.json(await Menu.find());
});

// CREATE a menu item
router.post("/", async (req, res) => {
  res.status(201).json(await Menu.create(req.body));
});

// UPDATE a menu item
router.put("/:id", async (req, res) => {
  res.json(await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// DELETE a menu item
router.delete("/:id", async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json({ message: "Menu item deleted" });
});

module.exports = router;
