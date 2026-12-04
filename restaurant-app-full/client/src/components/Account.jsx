import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearUser } from "../auth.js";

export default function Account({ user, onSignOut }) {
  const navigate = useNavigate();

  // Conditional rendering: only signed-in users see their profile
  if (!user) {
    return (
      <section className="panel">
        <p>Please <Link to="/signin">sign in</Link> to view your account.</p>
      </section>
    );
  }

  const handleSignOut = () => {
    clearUser();
    onSignOut();
    navigate("/signin");
  };

  return (
    <section className="panel">
      <h2>Your Account</h2>
      <p className="auth-note">You're signed in and ready for something delicious.</p>
      <div className="profile">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div className="profile-text">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
        <button className="btn" onClick={handleSignOut}>Sign Out</button>
      </div>
      <p><Link className="btn" to="/menu">Explore the Menu</Link></p>
    </section>
  );
}
