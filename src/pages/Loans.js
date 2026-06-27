import React, { useState, useEffect } from "react";
import "./Loans.css";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-toastify";

function Loans() {
  const { loans, borrowers, createLoan, updateLoan, deleteLoan, loading, fetchLoans } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    borrower_id: "",
    loan_amount: "",
    interest_rate: "5",
    loan_term_months: "",
    start_date: "",
    purpose: ""
  });

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleOpenModal = (loan = null) => {
    if (loan) {
      setEditingId(loan.id);
      setFormData({
        borrower_id: loan.borrower_id,
        loan_amount: loan.loan_amount,
        interest_rate: loan.interest_rate,
        loan_term_months: loan.loan_term_months,
        start_date: loan.start_date,
        purpose: loan.purpose
      });
    } else {
      setEditingId(null);
      setFormData({
        borrower_id: "",
        loan_amount: "",
        interest_rate: "5",
        loan_term_months: "",
        start_date: "",
        purpose: ""
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.borrower_id || !formData.loan_amount || !formData.loan_term_months || !formData.start_date) {
      toast.error("Please fill all required fields!");
      return;
    }

    try {
      if (editingId) {
        await updateLoan(editingId, formData);
        toast.success("Loan updated successfully!");
      } else {
        await createLoan(formData);
        toast.success("Loan created successfully!");
      }
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save loan");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this loan?")) {
      try {
        await deleteLoan(id);
        toast.success("Loan deleted successfully!");
      } catch (error) {
        toast.error(error.message || "Failed to delete loan");
      }
    }
  };

  const getBorrowerName = (borrowerId) => {
    const borrower = borrowers.find(b => b.id === borrowerId);
    return borrower ? borrower.full_name : "Unknown";
  };

  return (
    <div className="loans-container">
      <div className="loans-header">
        <div>
          <h1>Loan Registry</h1>
          <p>Monitor and review active and paid user accounts</p>
        </div>
        <button 
          className="add-loan-btn"
          onClick={() => handleOpenModal()}
        >
          + New Loan Application
        </button>
      </div>

      <div className="table-wrapper">
        <table className="loans-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Borrower</th>
              <th>Amount (UGX)</th>
              <th>Interest Rate</th>
              <th>Duration (Months)</th>
              <th>Start Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="8" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : loans.length === 0 ? (
              <tr><td colSpan="8" style={{ textAlign: 'center' }}>No loans found</td></tr>
            ) : (
              loans.map((loan) => (
                <tr key={loan.id}>
                  <td>#LN-{loan.id}</td>
                  <td className="borrower-name">{getBorrowerName(loan.borrower_id)}</td>
                  <td className="amount-col">{Number(loan.loan_amount).toLocaleString()}</td>
                  <td>{loan.interest_rate}%</td>
                  <td>{loan.loan_term_months}</td>
                  <td>{loan.start_date}</td>
                  <td>
                    <span className={`status-badge ${(loan.status || 'active').toLowerCase()}`}>
                      {loan.status || 'Active'}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleOpenModal(loan)}
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(loan.id)}
                      title="Delete"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingId ? "Edit Loan" : "New Loan Application"}</h2>
              <button className="close-btn" onClick={handleCloseModal}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Borrower *</label>
                <select
                  name="borrower_id"
                  value={formData.borrower_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a borrower</option>
                  {borrowers.map(b => (
                    <option key={b.id} value={b.id}>{b.full_name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Loan Amount (UGX) *</label>
                <input
                  type="number"
                  name="loan_amount"
                  value={formData.loan_amount}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="Enter amount"
                />
              </div>

              <div className="form-group">
                <label>Interest Rate (%) *</label>
                <input
                  type="number"
                  name="interest_rate"
                  value={formData.interest_rate}
                  onChange={handleChange}
                  required
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>

              <div className="form-group">
                <label>Loan Term (Months) *</label>
                <input
                  type="number"
                  name="loan_term_months"
                  value={formData.loan_term_months}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="Enter months"
                />
              </div>

              <div className="form-group">
                <label>Start Date *</label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Purpose</label>
                <textarea
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  placeholder="Enter loan purpose"
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Saving..." : "Save Loan"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Loans;
