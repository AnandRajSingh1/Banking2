import React, { useState } from 'react';

const AddCard = ({ user, onCardAdded, setView }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCard = {
      id: Date.now(),
      cardNumber,
      cardHolder,
      expiryDate,
      cvv
    };
    const updatedUser = {
      ...user,
      cards: [...user.cards, newCard]
    };
    onCardAdded(updatedUser);
    setView('dashboard');
  };

  return (
    <div className="form-view">
      <h2>Add Card</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required />
        <input type="text" placeholder="Card Holder Name" value={cardHolder} onChange={(e) => setCardHolder(e.target.value)} required />
        <input type="text" placeholder="Expiry Date (MM/YY)" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} required />
        <input type="text" placeholder="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} required />
        <button type="submit">Add Card</button>
        <button type="button" onClick={() => setView('dashboard')}>Back to Dashboard</button>
      </form>
    </div>
  );
};

export default AddCard;
