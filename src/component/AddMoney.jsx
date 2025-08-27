import React, { useState } from 'react';

const AddMoney = ({ user, onMoneyAdded, setView }) => {
  const [amount, setAmount] = useState('');
  const [selectedCard, setSelectedCard] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCard) {
      alert('Please select a card.');
      return;
    }
    if (parseFloat(amount) <= 0) {
      alert('Please enter a valid amount greater than zero.');
      return;
    }
    const updatedUser = {
      ...user,
      wallet: user.wallet + parseFloat(amount),
      transactions: [
        ...user.transactions,
        { id: Date.now(), type: 'add', amount: parseFloat(amount), date: new Date().toLocaleString() }
      ]
    };
    onMoneyAdded(updatedUser);
    setView('dashboard');
  };

  return (
    <div className="form-view">
      <h2>Add Money to Wallet</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <select value={selectedCard} onChange={(e) => setSelectedCard(e.target.value)} required>
          <option value="">Select a card</option>
          {user.cards.map(card => (
            <option key={card.id} value={card.id}>
              **** **** **** {card.cardNumber.slice(-4)}
            </option>
          ))}
        </select>
        <button type="submit">Add Money</button>
        <button type="button" onClick={() => setView('dashboard')}>Back to Dashboard</button>
      </form>
    </div>
  );
};

export default AddMoney;
