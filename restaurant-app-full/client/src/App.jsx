import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Landing from "./components/Landing.jsx";
import Menu from "./components/Menu.jsx";
import WorkingHours from "./components/WorkingHours.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Signup from "./components/Signup.jsx";
import Signin from "./components/Signin.jsx";
import Account from "./components/Account.jsx";
import { getUser } from "./auth.js";

export default function App() {
  const [user, setUser] = useState(getUser());

  return (
    <div className="app">
      <nav className="nav">
        <Link to="/" className="brand">What's Fare Fair</Link>
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/hours">Hours</Link>
          {user ? <Link to="/account">Account</Link> : <Link to="/signin">Sign in</Link>}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/hours" element={<WorkingHours />} />
        <Route path="/order" element={<OrderForm />} />
        <Route path="/signup" element={<Signup onAuth={setUser} />} />
        <Route path="/signin" element={<Signin onAuth={setUser} />} />
        <Route path="/account" element={<Account user={user} onSignOut={() => setUser(null)} />} />
      </Routes>
    </div>
  );
}
