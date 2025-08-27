import React, { useState } from 'react';

const Auth = ({ onLogin, onSignUp }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  // Login Component
  const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid email or password');
      }
    };

    return (
      <div className="auth-form">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
        </form>
        <p>
          Don't have an account? <button onClick={() => setIsLoginView(false)} className="link-button">Sign Up</button>
        </p>
      </div>
    );
  };

  // SignUp Component
  const SignUp = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      const users = JSON.parse(localStorage.getItem('users')) || [];
      if (users.find(u => u.email === email)) {
        setError('User with this email already exists');
        return;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        wallet: 0,
        cards: [],
        transactions: [],
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      onSignUp(newUser);
    };

    return (
      <div className="auth-form">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">Sign Up</button>
        </form>
        <p>
          Already have an account? <button onClick={() => setIsLoginView(true)} className="link-button">Login</button>
        </p>
      </div>
    );
  };

  return isLoginView ? <Login /> : <SignUp />;
};

export default Auth;
