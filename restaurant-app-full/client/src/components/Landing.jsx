import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <main>
      <header className="hero">
        <img src="/images/banner.jpg" alt="Fresh vegetables in a basket" />
        <div className="hero-tag">Welcome to What's Fare Fair</div>
      </header>

      <p className="tagline">
        What's Fare Fair is a local, community-driven restaurant serving fresh,
        healthy and creative plant-based food, made to order.
      </p>

      <section className="features">
        <div className="feature">
          <h4>About us</h4>
          <p>We are a local, community-driven restaurant focused on healthy food.</p>
        </div>
        <div className="feature">
          <h4>Our Menu</h4>
          <p>With a delicious listing, you have lots of tasty food to choose from.</p>
          <Link className="btn" to="/menu">View Menu</Link>
        </div>
        <div className="feature">
          <h4>Working Hours</h4>
          <p>We try to stay open so you get the food you want when you want it.</p>
          <Link className="btn" to="/hours">View Hours</Link>
        </div>
      </section>
    </main>
  );
}
