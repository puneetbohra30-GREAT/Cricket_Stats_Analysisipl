import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏏 Cricket AI</h2>

      <div className="links">
        <Link to="/">Live</Link>
        <Link to="/player">Player</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/chat">Chat</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/schedule">Schedule</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}

export default Navbar;