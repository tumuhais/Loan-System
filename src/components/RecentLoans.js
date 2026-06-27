import React from "react";

function RecentLoans() {

  const loans = [
    {
      borrower: "John Doe",
      amount: "UGX 500,000",
      status: "Active"
    },
    {
      borrower: "Sarah K",
      amount: "UGX 800,000",
      status: "Pending"
    },
    {
      borrower: "Peter M",
      amount: "UGX 1,200,000",
      status: "Paid"
    }
  ];

  return (

    <div className="table-card">

      <h2>Recent Loans</h2>

      <table>

        <thead>

          <tr>
            <th>Borrower</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {loans.map((loan, index) => (

            <tr key={index}>

              <td>{loan.borrower}</td>

              <td>{loan.amount}</td>

              <td>

                <span className={loan.status.toLowerCase()}>

                  {loan.status}

                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default RecentLoans;