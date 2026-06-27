import React, { createContext, useContext, useState } from "react";

const LoanContext = createContext();

export function LoanProvider({ children }) {
  const [borrowers, setBorrowers] = useState([
    { id: 1, name: "John Doe", phone: "0700000000", balance: 50000 },
    { id: 2, name: "Mary Jane", phone: "0780000000", balance: 20000 },
  ]);

  const [loans] = useState([
    { id: 1, borrowerId: 1, amount: 100000, status: "Active" },
    { id: 2, borrowerId: 2, amount: 50000, status: "Paid" },
  ]);

  // Add borrower function
  const addBorrower = (borrower) => {
    setBorrowers([
      ...borrowers,
      { ...borrower, id: Date.now(), balance: 0 },
    ]);
  };

  return (
    <LoanContext.Provider
      value={{
        borrowers,
        loans,
        addBorrower,
      }}
    >
      {children}
    </LoanContext.Provider>
  );
}

// custom hook
export const useLoan = () => useContext(LoanContext);