import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext"; // 1. Import Provider
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Borrowers from "./pages/Borrowers";
import AddBorrower from "./pages/AddBorrower";
import Loans from "./pages/Loans";
import Repayments from "./pages/Repayments";
import Login from "./pages/Login";
import Reports from "./pages/Reports";   // <-- Make sure this is imported
import Settings from "./pages/Settings";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("anso_token");
    if (token) setIsAuthenticated(true);
  }, []);

  const handleLoginSuccess = () => setIsAuthenticated(true);
  const handleLogout = () => {
    localStorage.removeItem("anso_token");
    localStorage.removeItem("anso_user");
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    // 2. Wrap everything inside AppProvider
    <AppProvider> 
      <BrowserRouter>
        <div className="app-container">
          <Sidebar onLogout={handleLogout} />
          <div className="main-content">
            <Topbar />
            <div className="page-body">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/borrowers" element={<Borrowers />} />
                <Route path="/add-borrower" element={<AddBorrower />} />
                <Route path="/loans" element={<Loans />} />
                <Route path="/repayments" element={<Repayments />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;