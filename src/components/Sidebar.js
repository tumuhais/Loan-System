import React from "react";
import "./Sidebar.css";
import {
  FaChartPie,
  FaUsers,
  FaMoneyBillWave,
  FaWallet,
  FaFileAlt,
  FaCog
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <div className="logo-circle">A</div>
        <div>
          <h2>Anso</h2>
          <p>Loan System</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {/* React Router 6 automatic active class selection */}
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaChartPie />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/borrowers" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaUsers />
          <span>Borrowers</span>
        </NavLink>

        <NavLink to="/loans" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaMoneyBillWave />
          <span>Loans</span>
        </NavLink>

        <NavLink to="/repayments" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaWallet />
          <span>Repayments</span>
        </NavLink>

        <NavLink to="/reports" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaFileAlt />
          <span>Reports</span>
        </NavLink>

        <NavLink to="/settings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaCog />
          <span>Settings</span>
        </NavLink>
      </nav>
    </div>
  );
}