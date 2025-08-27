import React from 'react';

const Transactions = ({ user, setView }) => {
  return (
    <div className="view-container">
      <h2>Transaction History</h2>
      {user.transactions.length > 0 ? (
        <ul className="transaction-list">
          {user.transactions.slice().reverse().map(tx => (
            <li key={tx.id} className={`transaction-item ${tx.type}`}>
              <p><strong>Type:</strong> {tx.type}</p>
              <p><strong>Amount:</strong> ${tx.amount.toFixed(2)}</p>
              {tx.to && <p><strong>To:</strong> {tx.to}</p>}
              {tx.from && <p><strong>From:</strong> {tx.from}</p>}
              <p><strong>Date:</strong> {tx.date}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No transactions yet.</p>
      )}
      <button type="button" onClick={() => setView('dashboard')}>Back to Dashboard</button>
    </div>
  );
};

export default Transactions;
