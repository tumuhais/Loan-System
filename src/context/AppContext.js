import React, { createContext, useState, useEffect, useContext } from "react";
import { borrowerAPI, loanAPI, repaymentAPI } from "../services/api";

// Initialize the global React Context
const AppContext = createContext();

export function AppProvider({ children }) {
  const [borrowers, setBorrowers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [repayments, setRepayments] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ============ BORROWER CRUD ============
  const fetchBorrowers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await borrowerAPI.getAll();
      setBorrowers(data.data || []);
      return data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching borrowers:", err);
    } finally {
      setLoading(false);
    }
  };

  const createBorrower = async (borrowerData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await borrowerAPI.create(borrowerData);
      setBorrowers(prev => [...prev, data.data]);
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateBorrower = async (id, borrowerData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await borrowerAPI.update(id, borrowerData);
      setBorrowers(prev => prev.map(b => b.id === id ? data.data : b));
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteBorrower = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await borrowerAPI.delete(id);
      setBorrowers(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============ LOAN CRUD ============
  const fetchLoans = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await loanAPI.getAll();
      setLoans(data.data || []);
      return data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching loans:", err);
    } finally {
      setLoading(false);
    }
  };

  const createLoan = async (loanData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loanAPI.create(loanData);
      setLoans(prev => [...prev, data.data]);
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateLoan = async (id, loanData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loanAPI.update(id, loanData);
      setLoans(prev => prev.map(l => l.id === id ? data.data : l));
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteLoan = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await loanAPI.delete(id);
      setLoans(prev => prev.filter(l => l.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============ REPAYMENT CRUD ============
  const fetchRepayments = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await repaymentAPI.getAll();
      setRepayments(data.data || []);
      return data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error fetching repayments:", err);
    } finally {
      setLoading(false);
    }
  };

  const createRepayment = async (repaymentData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await repaymentAPI.create(repaymentData);
      setRepayments(prev => [...prev, data.data]);
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateRepayment = async (id, repaymentData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await repaymentAPI.update(id, repaymentData);
      setRepayments(prev => prev.map(r => r.id === id ? data.data : r));
      return data.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteRepayment = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await repaymentAPI.delete(id);
      setRepayments(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ============ INITIALIZATION ============
  useEffect(() => {
    const token = localStorage.getItem("anso_token");
    const userData = localStorage.getItem("anso_user");
    
    if (userData) {
      setUser(JSON.parse(userData));
    }

    if (token) {
      fetchBorrowers();
      fetchLoans();
      fetchRepayments();
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        // State
        borrowers,
        loans,
        repayments,
        user,
        loading,
        error,
        
        // Borrower methods
        fetchBorrowers,
        createBorrower,
        updateBorrower,
        deleteBorrower,
        
        // Loan methods
        fetchLoans,
        createLoan,
        updateLoan,
        deleteLoan,
        
        // Repayment methods
        fetchRepayments,
        createRepayment,
        updateRepayment,
        deleteRepayment
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use AppContext
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}

// Custom hook for ultra-clean usage inside components
export function useApp() {
  return useContext(AppContext);
}