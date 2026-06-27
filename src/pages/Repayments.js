import React, { useState, useEffect } from "react";
import "./Repayments.css";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-toastify";

function Repayments() {
  const { repayments, loans, borrowers, createRepayment, updateRepayment, deleteRepayment, loading, fetchRepayments } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    loan_id: "",
    amount: "",
    payment_date: "",
    due_date: "",
    payment_method: "bank_transfer",
    notes: "",
    status: "paid"
  });

  useEffect(() => {
    fetchRepayments();
  }, []);

  const handleOpenModal = (repayment = null) => {
    if (repayment) {
      setEditingId(repayment.id);
      setFormData({
        loan_id: repayment.loan_id,
        amount: repayment.amount,
        payment_date: repayment.payment_date,
        due_date: repayment.due_date,
        payment_method: repayment.payment_method,
        notes: repayment.notes,
        status: repayment.status
      });
    } else {
      setEditingId(null);
      setFormData({
        loan_id: "",
        amount: "",
        payment_date: "",
        due_date: "",
        payment_method: "bank_transfer",
        notes: "",
        status: "paid"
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
    
    if (!formData.loan_id || !formData.amount || !formData.payment_date) {
      toast.error("Please fill all required fields!");
      return;
    }

    try {
      if (editingId) {
        await updateRepayment(editingId, formData);
        toast.success("Repayment updated successfully!");
      } else {
        await createRepayment(formData);
        toast.success("Repayment recorded successfully!");
      }
      handleCloseModal();
    } catch (error) {
      toast.error(error.message || "Failed to save repayment");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this repayment?")) {
      try {
        await deleteRepayment(id);
        toast.success("Repayment deleted successfully!");
      } catch (error) {
        toast.error(error.message || "Failed to delete repayment");
      }
    }
  };

  const getBorrowerName = (loanId) => {
    const loan = loans.find(l => l.id === loanId);
    if (loan) {
      const borrower = borrowers.find(b => b.id === loan.borrower_id);
      return borrower ? borrower.full_name : "Unknown";
    }
    return "Unknown";
  };

  return (
    <div className="repayments-container">
      <div className="repayments-header">
        <div>
          <h1>Repayments Log</h1>
          <p>Track and manage incoming loan repayments</p>
        </div>
        <button 
          className="add-payment-btn"
          onClick={() => handleOpenModal()}
        >
          + Record Repayment
        </button>
      </div>

      <div className="table-wrapper">
        <table className="repayments-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Borrower</th>
              <th>Loan ID</th>
              <th>Amount (UGX)</th>
              <th>Payment Date</th>
              <th>Due Date</th>
              <th>Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="9" style={{ textAlign: 'center' }}>Loading...</td></tr>
            ) : repayments.length === 0 ? (
              <tr><td colSpan="9" style={{ textAlign: 'center' }}>No repayments recorded</td></tr>
            ) : (
              repayments.map((repayment) => (
                <tr key={repayment.id}>
                  <td>#RP-{repayment.id}</td>
                  <td className="borrower-name">{getBorrowerName(repayment.loan_id)}</td>
                  <td>#LN-{repayment.loan_id}</td>
                  <td className="amount-col">{Number(repayment.amount).toLocaleString()}</td>
                  <td>{repayment.payment_date}</td>
                  <td>{repayment.due_date || "-"}</td>
                  <td><span className="method-tag">{repayment.payment_method || "Cash"}</span></td>
                  <td>
                    <span className={`status-badge ${repayment.status || 'paid'}`}>
                      {repayment.status || "Paid"}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleOpenModal(repayment)}
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(repayment.id)}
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
              <h2>{editingId ? "Edit Repayment" : "Record Repayment"}</h2>
              <button className="close-btn" onClick={handleCloseModal}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Loan *</label>
                <select
                  name="loan_id"
                  value={formData.loan_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a loan</option>
                  {loans.map(l => (
                    <option key={l.id} value={l.id}>
                      Loan #{l.id} - {getBorrowerName(l.id)} (UGX {Number(l.loan_amount).toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Amount (UGX) *</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="Enter repayment amount"
                />
              </div>

              <div className="form-group">
                <label>Payment Date *</label>
                <input
                  type="date"
                  name="payment_date"
                  value={formData.payment_date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  name="due_date"
                  value={formData.due_date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Payment Method</label>
                <select
                  name="payment_method"
                  value={formData.payment_method}
                  onChange={handleChange}
                >
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="mobile_money">Mobile Money</option>
                  <option value="cash">Cash</option>
                  <option value="check">Check</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add notes about this repayment"
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Saving..." : "Save Repayment"}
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

export default Repayments;