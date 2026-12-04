require("dotenv").config();
const mongoose = require("mongoose");
const Menu = require("./models/Menu");

const items = [
  { name: "Broccoli Pie", description: "A green pie with an earthy crust", price: 12.99, image: "/images/broccoli-pie.jpg" },
  { name: "Eggplant Smoothie", description: "A purple shake with an earthy quake", price: 5.99, image: "/images/eggplant-smoothie.jpg" },
  { name: "Watermelon Sushi", description: "A red roll with atmospheric sweetness", price: 8.99, image: "/images/watermelon-sushi.jpg" },
  { name: "Beet Burger", description: "A deep-red patty on a toasted bun", price: 10.49, image: "/images/beet-burger.jpg" },
  { name: "Carrot Soup", description: "A warm, silky soup with ginger", price: 6.49, image: "/images/carrot-soup.jpg" },
  { name: "Pumpkin Pasta", description: "Ribbons of pasta in pumpkin cream", price: 11.25, image: "/images/pumpkin-pasta.jpg" },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Menu.deleteMany({});
  await Menu.insertMany(items);
  console.log("Menu seeded with", items.length, "items");
  process.exit(0);
})();
