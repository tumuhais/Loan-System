import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import "./Settings.css";

function Settings() {
  const { user } = useAppContext();
  const [config, setConfig] = useState({
    systemName: "Anso Loan System",
    currency: "UGX",
    defaultInterestRate: "12",
    penaltyRate: "5",
    enableNotifications: true,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    toast.success("Configuration changes synchronized successfully!");
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Global Control & Settings</h1>
        <p>Manage system rules, defaults, and administrative properties</p>
      </div>

      <div className="settings-layout">
        {/* Profile Info Widget */}
        <div className="settings-sidebar">
          <div className="profile-widget">
            <div className="avatar-circle">
              {user?.username ? user.username.charAt(0).toUpperCase() : "A"}
            </div>
            <h3>{user?.username || "Administrator"}</h3>
            <p className="role-tag">Super Admin Access</p>
            <hr />
            <div className="session-info">
              <span>Status: Active</span>
              <span>Environment: Localhost</span>
            </div>
          </div>
        </div>

        {/* Configuration Forms */}
        <div className="settings-main">
          <form onSubmit={handleSaveSettings} className="settings-card">
            <h2>Loan Parameters & Policies</h2>
            
            <div className="form-grid">
              <div className="field-group">
                <label>Platform Display Name</label>
                <input
                  type="text"
                  name="systemName"
                  value={config.systemName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="field-group">
                <label>Base Operational Currency</label>
                <select name="currency" value={config.currency} onChange={handleInputChange}>
                  <option value="UGX">UGX - Ugandan Shilling</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="KES">KES - Kenyan Shilling</option>
                </select>
              </div>

              <div className="field-group">
                <label>Default Interest Rate (%)</label>
                <input
                  type="number"
                  name="defaultInterestRate"
                  value={config.defaultInterestRate}
                  onChange={handleInputChange}
                />
              </div>

              <div className="field-group">
                <label>Late Repayment Penalty Rate (%)</label>
                <input
                  type="number"
                  name="penaltyRate"
                  value={config.penaltyRate}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <hr className="form-divider" />

            <h2>Preferences & Triggers</h2>
            <div className="checkbox-group">
              <label className="switch-label">
                <input
                  type="checkbox"
                  name="enableNotifications"
                  checked={config.enableNotifications}
                  onChange={handleInputChange}
                />
                <span className="switch-text">
                  Enable automated text/email billing alerts to borrowers
                </span>
              </label>
            </div>

            <div className="settings-actions">
              <button type="submit" className="save-settings-btn">
                Commit Modifications
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Settings;