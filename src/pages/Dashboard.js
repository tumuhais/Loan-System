import React, { useEffect } from "react";
import "./Dashboard.css";

import QuickActions from "../components/QuickActions";
import RecentLoans from "../components/RecentLoans";
import RecentRepayments from "../components/RecentRepayments";
import { useAppContext } from "../context/AppContext";

import {
  FaUsers,
  FaMoneyBillWave,
  FaWallet,
  FaClock,
} from "react-icons/fa";

function Dashboard() {
  // Pull live datasets and explicit data fetch methods from your updated AppContext
  const { 
    borrowers, 
    loans, 
    loading, 
    fetchBorrowers, 
    fetchLoans, 
    fetchRepayments 
  } = useAppContext();

  // Run on-demand synchronization when the dashboard page mounts
  useEffect(() => {
    fetchBorrowers();
    fetchLoans();
    fetchRepayments();
  }, [fetchBorrowers, fetchLoans, fetchRepayments]);

  // Compute live administrative operational metrics
  const totalBorrowers = borrowers?.length || 0;
  const activeLoansCount = loans?.filter(l => l.status === "active" || l.status === "approved").length || 0;
  const pendingLoansCount = loans?.filter(l => l.status === "pending").length || 0;
  
  const totalLoanedSum = loans?.reduce((sum, loan) => {
    return sum + (Number(loan.amount) || 0);
  }, 0) || 0;

  const stats = [
    {
      title: "Borrowers",
      value: loading ? "..." : totalBorrowers.toString(),
      icon: <FaUsers />,
      color: "blue",
    },
    {
      title: "Active Loans",
      value: loading ? "..." : activeLoansCount.toString(),
      icon: <FaMoneyBillWave />,
      color: "green",
    },
    {
      title: "Total Loaned",
      value: loading ? "Loading..." : `UGX ${totalLoanedSum.toLocaleString()}`,
      icon: <FaWallet />,
      color: "purple",
    },
    {
      title: "Pending",
      value: loading ? "..." : pendingLoansCount.toString(),
      icon: <FaClock />,
      color: "orange",
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, Administrator</p>
        </div>
        <div className="date-badge">
          {new Date().toDateString()}
        </div>
      </div>

      {/* Dynamic Summary Cards */}
      <div className="card-container">
        {stats.map((card, index) => (
          <div className={`stat-card ${card.color}`} key={index}>
            <div className="stat-info">
              <span>{card.title}</span>
              <h3>{card.value}</h3>
            </div>
            <div className="stat-icon">{card.icon}</div>
          </div>
        ))}
      </div>

      {/* Middle Layout: Quick Actions & Chart Side by Side */}
      <div className="dashboard-middle-grid">
        <QuickActions />
        
        <div className="dashboard-chart">
          <h2>Loan Distribution</h2>
          <div className="chart-placeholder">
            <p>
              {loading 
                ? "Analyzing database properties..." 
                : totalBorrowers === 0 
                  ? "Register a borrower to initialize the metrics pipeline." 
                  : "Live distribution metric visualization ready."
              }
            </p>
          </div>
        </div>
      </div>

      {/* Tables Layout */}
      <div className="dashboard-grid">
        <RecentLoans loans={loans} loading={loading} />
        <RecentRepayments loading={loading} />
      </div>
    </div>
  );
}

export default Dashboard;