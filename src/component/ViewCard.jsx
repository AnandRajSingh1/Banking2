import React from 'react';

const ViewCard = ({ user, setView }) => {
  return (
    <div className="view-container">
      <h2>Your Cards</h2>
      {user.cards.length > 0 ? (
        <div className="card-list">
          {user.cards.map(card => (
            <div key={card.id} className="card-item">
              <p><strong>Card Number:</strong> **** **** **** {card.cardNumber.slice(-4)}</p>
              <p><strong>Card Holder:</strong> {card.cardHolder}</p>
              <p><strong>Expiry Date:</strong> {card.expiryDate}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No cards added yet.</p>
      )}
      <button type="button" onClick={() => setView('dashboard')}>Back to Dashboard</button>
    </div>
  );
};

export default ViewCard;
