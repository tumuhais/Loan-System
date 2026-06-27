import React from "react";

function RecentRepayments() {

  const repayments = [

    {
      borrower: "John Doe",
      amount: "UGX 100,000",
      date: "Today"
    },

    {
      borrower: "Mary Jane",
      amount: "UGX 250,000",
      date: "Yesterday"
    },

    {
      borrower: "Alex K",
      amount: "UGX 80,000",
      date: "15 Jun 2026"
    }

  ];

  return (

    <div className="table-card">

      <h2>Recent Repayments</h2>

      <table>

        <thead>

          <tr>
            <th>Borrower</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>

        </thead>

        <tbody>

          {repayments.map((payment, index) => (

            <tr key={index}>

              <td>{payment.borrower}</td>

              <td>{payment.amount}</td>

              <td>{payment.date}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default RecentRepayments;