import React, { useState, useEffect } from 'react';
import AddCard from './AddCard';
import ViewCard from './ViewCard';
import AddMoney from './AddMoney';
import SendMoney from './SendMoney';
import Transactions from './Transactions';

const Dashboard = ({ user, onLogout }) => {
  const [currentUser, setCurrentUser] = useState(user);
  const [view, setView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUser = users.find(u => u.id === user.id);
    if (updatedUser) {
      setCurrentUser(updatedUser);
    }
  }, [view, user.id]);

  const updateUser = (updatedUser) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === updatedUser.id);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
    }
  };

  const handleSetView = (newView) => {
    setView(newView);
    setIsSidebarOpen(false); // Close sidebar on navigation
  };

  const renderView = () => {
    switch (view) {
      case 'add-card':
        return <AddCard user={currentUser} onCardAdded={updateUser} setView={handleSetView} />;
      case 'view-card':
        return <ViewCard user={currentUser} setView={handleSetView} />;
      case 'add-money':
        return <AddMoney user={currentUser} onMoneyAdded={updateUser} setView={handleSetView} />;
      case 'send-money':
        return <SendMoney user={currentUser} onMoneySent={updateUser} setView={handleSetView} />;
      case 'transactions':
        return <Transactions user={currentUser} setView={handleSetView} />;
      default:
        return (
          <div className="dashboard-main">
            <h2>Welcome, {currentUser.name}!</h2>
            <div className="wallet-balance">
              <h3>Wallet Balance</h3>
              <p>${currentUser.wallet.toFixed(2)}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <h2>ZOQQ</h2>
        <button onClick={() => handleSetView('dashboard')} className={view === 'dashboard' ? 'active' : ''}>Dashboard</button>
        <button onClick={() => handleSetView('add-card')} className={view === 'add-card' ? 'active' : ''}>Add Card</button>
        <button onClick={() => handleSetView('view-card')} className={view === 'view-card' ? 'active' : ''}>View Cards</button>
        <button onClick={() => handleSetView('add-money')} className={view === 'add-money' ? 'active' : ''}>Add Money</button>
        <button onClick={() => handleSetView('send-money')} className={view === 'send-money' ? 'active' : ''}>Send Money</button>
        <button onClick={() => handleSetView('transactions')} className={view === 'transactions' ? 'active' : ''}>Transactions</button>
      </aside>
      <div className="main-panel">
        <header className="top-navbar">
          <button className="menu-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>☰</button>
          <h1>Welcome to ZOQQ Payment services</h1>
          <button onClick={onLogout} className="logout-button">Logout</button>
        </header>
        <main className="content-area">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
