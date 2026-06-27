import React from "react";

function SummaryCard({ title, value, icon }) {
  return (
    <div className="card">
      <div className="card-icon">
        {icon}
      </div>

      <div className="card-content">
        <h3>{title}</h3>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default SummaryCard;