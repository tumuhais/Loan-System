import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import "./Borrowers.css";

function Borrowers() {
  const navigate = useNavigate();
  const { borrowers, loading, fetchBorrowers, deleteBorrower } = useAppContext();
  
  // State for responsive quick-view detail modal
  const [selectedBorrower, setSelectedBorrower] = useState(null);

  useEffect(() => {
    fetchBorrowers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this borrower?")) {
      try {
        await deleteBorrower(id);
        toast.success("Borrower deleted successfully!");
      } catch (error) {
        toast.error(error.message || "Failed to delete borrower");
      }
    }
  };

  return (
    <div className="borrowers-container">
      <div className="borrowers-header">
        <div>
          <h1>Borrowers Directory</h1>
          <p>View, track, and manage all registered clients</p>
        </div>
        <button 
          className="add-borrower-btn"
          onClick={() => navigate("/add-borrower")}
        >
          + Add New Borrower
        </button>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <div style={{ padding: "30px", textAlign: "center", color: "#94a3b8" }}>
            Loading Borrowers Database...
          </div>
        ) : (
          <table className="borrowers-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>National ID</th>
                <th>Employment</th>
                <th>Monthly Income</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {borrowers.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", color: "#64748b" }}>
                    No borrowers registered yet.
                  </td>
                </tr>
              ) : (
                borrowers.map((borrower) => (
                  <tr key={borrower.id}>
                    <td>#{borrower.id}</td>
                    <td className="borrower-name">{borrower.full_name}</td>
                    <td>{borrower.email || "-"}</td>
                    <td>{borrower.phone || "-"}</td>
                    <td>{borrower.national_id || "-"}</td>
                    <td>{borrower.employment_status || "-"}</td>
                    <td>
                      {borrower.monthly_income 
                        ? `UGX ${Number(borrower.monthly_income).toLocaleString()}` 
                        : "-"}
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button
                          className="action-btn view-btn"
                          onClick={() => setSelectedBorrower(borrower)}
                          title="View Details"
                        >
                          👁
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => handleDelete(borrower.id)}
                          title="Delete"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Clean Details Modal Backdrop */}
      {selectedBorrower && (
        <div className="modal-backdrop" onClick={() => setSelectedBorrower(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Client Profile: {selectedBorrower.full_name}</h2>
              <button className="close-modal" onClick={() => setSelectedBorrower(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p><strong>System ID:</strong> #{selectedBorrower.id}</p>
              <p><strong>National ID:</strong> {selectedBorrower.national_id || "N/A"}</p>
              <p><strong>Date of Birth:</strong> {selectedBorrower.date_of_birth || "N/A"}</p>
              <p><strong>Residential Address:</strong> {selectedBorrower.address || "N/A"}</p>
              <p><strong>Employment Status:</strong> {selectedBorrower.employment_status || "N/A"}</p>
              <p>
                <strong>Monthly Income:</strong>{" "}
                {selectedBorrower.monthly_income 
                  ? `UGX ${Number(selectedBorrower.monthly_income).toLocaleString()}` 
                  : "N/A"}
              </p>
              <p>
                <strong style={{ color: selectedBorrower.credit_score < 600 ? "#ef4444" : "#10b981" }}>
                  Credit Score:
                </strong>{" "}
                {selectedBorrower.credit_score || "N/A"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Borrowers;