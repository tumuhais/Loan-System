import React, { useState } from "react";
import "./AddBorrower.css";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function AddBorrower() {
  const navigate = useNavigate();
  const { createBorrower, loading, error } = useAppContext();
  
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
    national_id: "",
    date_of_birth: "",
    employment_status: "",
    monthly_income: "",
    credit_score: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!form.full_name.trim()) {
      toast.error("Full name is required!");
      return;
    }
    if (!form.phone.trim()) {
      toast.error("Phone number is required!");
      return;
    }

    try {
      await createBorrower(form);
      toast.success("Borrower added successfully!");
      
      // Reset form
      setForm({
        full_name: "",
        email: "",
        phone: "",
        address: "",
        national_id: "",
        date_of_birth: "",
        employment_status: "",
        monthly_income: "",
        credit_score: ""
      });
      
      // Redirect to borrowers list
      setTimeout(() => navigate("/borrowers"), 1500);
    } catch (err) {
      toast.error(err.message || "Failed to add borrower");
    }
  };

  return (
    <div className="add-borrower-container">
      <div className="form-header">
        <h1>Register New Borrower</h1>
        <p>Create a profile for a new client entering the loan system</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="form-card">
        <form onSubmit={handleSubmit} className="borrower-form">
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="full_name">Full Name *</label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                disabled={loading}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. +256 700 000000"
                disabled={loading}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Residential Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="e.g. Plot 4, Kampala Rd"
                disabled={loading}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="national_id">National ID</label>
              <input
                type="text"
                id="national_id"
                name="national_id"
                value={form.national_id}
                onChange={handleChange}
                placeholder="Enter national ID"
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="date_of_birth">Date of Birth</label>
              <input
                type="date"
                id="date_of_birth"
                name="date_of_birth"
                value={form.date_of_birth}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="employment_status">Employment Status</label>
              <select
                id="employment_status"
                name="employment_status"
                value={form.employment_status}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="">Select employment status</option>
                <option value="employed">Employed</option>
                <option value="self-employed">Self-employed</option>
                <option value="unemployed">Unemployed</option>
                <option value="retired">Retired</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="monthly_income">Monthly Income</label>
              <input
                type="number"
                id="monthly_income"
                name="monthly_income"
                value={form.monthly_income}
                onChange={handleChange}
                placeholder="Enter monthly income"
                min="0"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="credit_score">Credit Score</label>
              <input
                type="number"
                id="credit_score"
                name="credit_score"
                value={form.credit_score}
                onChange={handleChange}
                placeholder="Enter credit score (0 - 1000)"
                min="0"
                max="1000"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary save-btn"
              disabled={loading}
            >
              {loading ? "Saving Profile..." : "Save Borrower Profile"}
            </button>
            <button 
              type="button" 
              onClick={() => navigate("/borrowers")}
              className="btn btn-secondary cancel-btn"
              disabled={loading}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddBorrower;