import React, { createContext, useState, useContext } from "react";

const LoanContext = createContext();

export const LoanProvider = ({ children }) => {
  const [borrowers, setBorrowers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [repayments, setRepayments] = useState([]);

  const addBorrower = (borrower) => {
    setBorrowers([...borrowers, { id: Date.now(), ...borrower }]);
  };

  const addLoan = (loan) => {
    setLoans([...loans, { id: Date.now(), ...loan }]);
  };

  const addRepayment = (repayment) => {
    setRepayments([...repayments, { id: Date.now(), ...repayment }]);
  };

  const value = {
    borrowers,
    setBorrowers,
    loans,
    setLoans,
    repayments,
    setRepayments,
    addBorrower,
    addLoan,
    addRepayment,
  };

  return (
    <LoanContext.Provider value={value}>
      {children}
    </LoanContext.Provider>
  );
};

export const useLoanContext = () => {
  const context = useContext(LoanContext);
  if (!context) {
    throw new Error("useLoanContext must be used within LoanProvider");
  }
  return context;
};
