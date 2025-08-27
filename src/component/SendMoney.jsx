import React, { useState } from 'react';

const SendMoney = ({ user, onMoneySent, setView }) => {
  const [recipientEmail, setRecipientEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const recipient = users.find(u => u.email === recipientEmail);

    if (!recipient) {
      setError('Recipient not found.');
      return;
    }
    if (parseFloat(amount) <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }
    if (user.wallet < parseFloat(amount)) {
      setError('Insufficient balance.');
      return;
    }

    // Update sender
    const updatedSender = {
      ...user,
      wallet: user.wallet - parseFloat(amount),
      transactions: [
        ...user.transactions,
        { id: Date.now(), type: 'sent', amount: parseFloat(amount), to: recipient.name, date: new Date().toLocaleString() }
      ]
    };

    // Update recipient
    const updatedRecipient = {
      ...recipient,
      wallet: recipient.wallet + parseFloat(amount),
      transactions: [
        ...recipient.transactions,
        { id: Date.now(), type: 'received', amount: parseFloat(amount), from: user.name, date: new Date().toLocaleString() }
      ]
    };
    
    const updatedUsers = users.map(u => {
      if (u.id === user.id) return updatedSender;
      if (u.id === recipient.id) return updatedRecipient;
      return u;
    });

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    onMoneySent(updatedSender);
    setView('transactions');
  };

  return (
    <div className="form-view">
      <h2>Send Money</h2>
      <p className="available-balance">Available Balance: ${user.wallet.toFixed(2)}</p>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Recipient's Email" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} required />
        <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <button type="submit" >Send Money</button>
        <button type="button" onClick={() => setView('dashboard')}>Back to Dashboard</button>
      </form>
    </div>
  );
};

export default SendMoney;
