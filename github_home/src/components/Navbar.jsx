
import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="icon-btn menu-btn"></button>
        <span className="github-logo">●</span>
        <span className="dashboard-title">Dashboard</span>
      </div>
      <div className="navbar-right">
        <div className="search-box">
          <span>🔍</span>
          <input type="text" placeholder="Type / to search"/>
          <span className="search-shortcut">›_</span>
        </div>
        <button className="icon-btn">
          👥 <span className="dropdown">⌄</span>
        </button>
        <div className="separator"></div>
        <button className="icon-btn">➕<span className="dropdown">⌄</span></button>
        <button className="icon-btn">◉</button>
        <button className="icon-btn">⑂</button>
        <button className="icon-btn">▤</button>
        <button className="icon-btn">▱</button>
        <button className="profile-btn"></button>
      </div>
    </nav>
  );
};

export default Navbar;
