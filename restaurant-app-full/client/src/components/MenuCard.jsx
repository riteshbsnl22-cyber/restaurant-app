import React from "react";

// Receives the food item and the Order Now handler as props
export default function MenuCard({ item, onOrder }) {
  return (
    <article className="card">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p className="desc">{item.description}</p>
      <p className="price">${Number(item.price).toFixed(2)}</p>
      <button className="btn" onClick={() => onOrder(item)}>
        Order Now
      </button>
    </article>
  );
}
