import React, { useState, useEffect } from 'react';
import AppStyles from './AppStyles';
import Auth from './component/Auth';
import Dashboard from './component/Dashboard';

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogin = (loggedInUser) => {
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const handleSignUp = (newUser) => {
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <>
      <AppStyles />
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <div className="auth-container">
          <Auth onLogin={handleLogin} onSignUp={handleSignUp} />
        </div>
      )}
    </>
  );
};

export default App;
