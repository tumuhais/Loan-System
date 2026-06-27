import React from "react";
import {
  FaUserPlus,
  FaMoneyCheckAlt,
  FaChartBar
} from "react-icons/fa";

function QuickActions() {
  return (
    <div className="actions">

      <button className="action-btn">
        <FaUserPlus />
        <span>Add Borrower</span>
      </button>

      <button className="action-btn">
        <FaMoneyCheckAlt />
        <span>Issue Loan</span>
      </button>

      <button className="action-btn">
        <FaChartBar />
        <span>Generate Report</span>
      </button>

    </div>
  );
}

export default QuickActions;