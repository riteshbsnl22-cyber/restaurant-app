import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMenu } from "../api.js";
import MenuCard from "./MenuCard.jsx";

// Fallback items are used if the backend is not reachable
const fallback = [
  { _id: "1", name: "Broccoli Pie", description: "A green pie with an earthy crust", price: 12.99, image: "/images/broccoli-pie.jpg" },
  { _id: "2", name: "Eggplant Smoothie", description: "A purple shake with an earthy quake", price: 5.99, image: "/images/eggplant-smoothie.jpg" },
  { _id: "3", name: "Watermelon Sushi", description: "A red roll with atmospheric sweetness", price: 8.99, image: "/images/watermelon-sushi.jpg" },
  { _id: "4", name: "Beet Burger", description: "A deep-red patty on a toasted bun", price: 10.49, image: "/images/beet-burger.jpg" },
  { _id: "5", name: "Carrot Soup", description: "A warm, silky soup with ginger", price: 6.49, image: "/images/carrot-soup.jpg" },
  { _id: "6", name: "Pumpkin Pasta", description: "Ribbons of pasta in pumpkin cream", price: 11.25, image: "/images/pumpkin-pasta.jpg" },
];

export default function Menu() {
  const [items, setItems] = useState(fallback);
  const navigate = useNavigate();

  useEffect(() => {
    getMenu()
      .then((data) => data.length && setItems(data))
      .catch(() => setItems(fallback));
  }, []);

  return (
    <section className="panel">
      <h2>Our Menu</h2>
      <div className="menu-grid">
        {items.map((item) => (
          <MenuCard
            key={item._id}
            item={item}
            onOrder={(selected) => navigate("/order", { state: { item: selected } })}
          />
        ))}
      </div>
    </section>
  );
}
