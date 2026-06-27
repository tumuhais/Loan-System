import React from "react";
import "./Topbar.css";

import {
  FaSearch,
  FaBell,
  FaMoon,
  FaUserCircle
} from "react-icons/fa";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search borrowers, loans..."
          />
        </div>
      </div>

      <div className="topbar-right">
        <button className="icon-btn">
          <FaMoon />
        </button>

        <button className="icon-btn notification">
          <FaBell />
          <span className="badge">3</span>
        </button>

        <div className="profile">
          <FaUserCircle className="profile-icon" />
          <div className="profile-info">
            <h4>Administrator</h4>
            <p>Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;