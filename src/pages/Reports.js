import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import "./Reports.css";

function Reports() {
  const { loans, repayments, borrowers, loading } = useAppContext();
  const [stats, setStats] = useState({
    totalDisbursed: 0,
    totalCollected: 0,
    activeLoansCount: 0,
    totalClients: 0,
  });

  useEffect(() => {
    if (loans && repayments && borrowers) {
      const active = loans.filter((l) => l.status === "active" || l.status === "approved").length;
      const disbursed = loans.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
      const collected = repayments.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

      setStats({
        totalDisbursed: disbursed,
        totalCollected: collected,
        activeLoansCount: active,
        totalClients: borrowers.length,
      });
    }
  }, [loans, repayments, borrowers]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="reports-container">
      <div className="reports-header">
        <div>
          <h1>System Reports & Analytics</h1>
          <p>Financial summaries and operational metrics for Anso Loan System</p>
        </div>
        <button className="print-btn" onClick={handlePrint}>
          🖨 Print Summary Report
        </button>
      </div>

      {loading ? (
        <div className="reports-loading">Compiling real-time financials...</div>
      ) : (
        <>
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>Total Principal Disbursed</h3>
              <p className="metric-val">UGX {stats.totalDisbursed.toLocaleString()}</p>
              <span className="metric-sub">Lifetime portfolio value</span>
            </div>
            <div className="metric-card success">
              <h3>Total Revenue Collected</h3>
              <p className="metric-val">UGX {stats.totalCollected.toLocaleString()}</p>
              <span className="metric-sub">Principal + interest collections</span>
            </div>
            <div className="metric-card warning">
              <h3>Active Loan Accounts</h3>
              <p className="metric-val">{stats.activeLoansCount}</p>
              <span className="metric-sub">Open files requiring collection</span>
            </div>
            <div className="metric-card info">
              <h3>Registered Borrowers</h3>
              <p className="metric-val">{stats.totalClients}</p>
              <span className="metric-sub">Total user base directory</span>
            </div>
          </div>

          <div className="reports-charts-mock">
            <div className="chart-box">
              <h3>Recent Loan Activity Pipeline</h3>
              <div className="mock-list">
                {loans.slice(-3).reverse().map((loan, idx) => (
                  <div key={idx} className="mock-row">
                    <span>Account #{loan.id}</span>
                    <strong>UGX {Number(loan.amount).toLocaleString()}</strong>
                    <span className={`status-badge ${loan.status}`}>{loan.status}</span>
                  </div>
                ))}
                {loans.length === 0 && <p className="empty-txt">No recent activity detected.</p>}
              </div>
            </div>

            <div className="chart-box">
              <h3>Portfolio Health Matrix</h3>
              <div className="health-bar-container">
                <div className="health-label">
                  <span>Collection Efficiency Rate</span>
                  <strong>
                    {stats.totalDisbursed > 0
                      ? ((stats.totalCollected / stats.totalDisbursed) * 100).toFixed(1)
                      : 0}%
                  </strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        stats.totalDisbursed > 0
                          ? Math.min((stats.totalCollected / stats.totalDisbursed) * 100, 100)
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Reports;