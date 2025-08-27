import { useEffect } from 'react';

const AppStyles = () => {
  useEffect(() => {
    const styles = `
      /* General Styles */
      body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        margin: 0;
        background-color: #f4f7f6;
        color: #333;
      }
      .auth-container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }
      .auth-form {
        background: white;
        padding: 40px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        width: 100%;
        max-width: 400px;
        text-align: center;
      }
      .auth-form input {
        width: 100%;
        padding: 12px;
        margin-bottom: 15px;
        border: 1px solid #ddd;
        border-radius: 5px;
        box-sizing: border-box;
      }
      .auth-form button {
        width: 100%;
        padding: 12px;
        background-color: #6a11cb;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
        transition: background-color 0.3s;
      }
      .auth-form button:hover {
        background-color: #2575fc;
      }
      .link-button {
        background: none;
        border: none;
        color: #6a11cb;
        cursor: pointer;
        padding: 0;
        font-size: 14px;
      }
      .error {
        color: #e74c3c;
        margin-bottom: 15px;
      }
      /* Dashboard styles */
      .dashboard-layout {
        display: flex;
        height: 100vh;
      }
      .sidebar {
        width: 250px;
        background: #2c3e50;
        color: white;
        display: flex;
        flex-direction: column;
        padding: 20px 0;
        transition: transform 0.3s ease-in-out;
      }
      .sidebar h2 {
        text-align: center;
        margin-bottom: 30px;
        font-size: 24px;
      }
      .sidebar button {
        background: none;
        border: none;
        color: white;
        padding: 15px 20px;
        text-align: left;
        width: 100%;
        cursor: pointer;
        font-size: 16px;
        transition: background-color 0.3s;
      }
      .sidebar button:hover, .sidebar button.active {
        background-color: #34495e;
      }
      .main-panel {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        width: calc(100% - 250px);
      }
      .top-navbar {
        background-color: #fff;
        padding: 0 20px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 60px;
        z-index: 10;
      }
      .top-navbar h1 {
        color: #6a11cb;
        margin: 0;
        font-size: 18px;
      }
      .top-navbar .logout-button {
        background-color: #e74c3c;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.3s;
      }
      .top-navbar .logout-button:hover {
        background-color: #c0392b;
      }
      .content-area {
        flex-grow: 1;
        padding: 20px;
        overflow-y: auto;
        background-color: #f4f7f6;
      }
      .wallet-balance {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 10px;
        display: inline-block;
        min-width: 280px;
      }
      .wallet-balance h3 {
        margin: 0;
        font-size: 20px;
      }
      .wallet-balance p {
        margin: 10px 0 0;
        font-size: 36px;
        font-weight: bold;
      }
      .form-view, .view-container {
        max-width: 100%;
        margin: 0 auto;
        background: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.05);
      }
      .form-view h2, .view-container h2 {
        text-align: center;
        margin-bottom: 25px;
      }
      .available-balance {
        text-align: center;
        font-size: 18px;
        color: #555;
        margin-bottom: 20px;
        font-weight: bold;
      }
      .form-view form {
        display: flex;
        flex-direction: column;
      }
      .form-view input, .form-view select {
        padding: 12px;
        margin-bottom: 15px;
        border: 1px solid #ddd;
        border-radius: 5px;
      }
      .form-view button {
        padding: 12px;
        border-radius: 5px;
        border: none;
        cursor: pointer;
        font-size: 16px;
        margin-top: 10px;
      }
      .form-view button[type="submit"] {
        background-color: #6a11cb;
        color: white;
      }
      .form-view button[type="button"] {
        background-color: #f0f0f0;
        color: #333;
      }
      .card-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
      .card-item {
        background: #f9f9f9;
        padding: 20px;
        border-radius: 8px;
        border-left: 5px solid #6a11cb;
      }
      .transaction-list {
        list-style: none;
        padding: 0;
      }
      .transaction-item {
        background: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 10px;
        border-left: 5px solid;
      }
      .transaction-item.add, .transaction-item.received {
        border-color: #2ecc71;
      }
      .transaction-item.sent {
        border-color: #e74c3c;
      }
      .transaction-item p {
        margin: 5px 0;
      }
      @media (max-width: 768px) {
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          height: 100%;
          z-index: 1000;
          transform: translateX(-100%);
        }
        .sidebar.open {
          transform: translateX(0);
        }
        .main-panel {
          width: 100%;
        }
        .content-area {
          padding: 15px;
        }
      }
    `;
    const styleElement = document.createElement('style');
    styleElement.innerHTML = styles;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return null;
};

export default AppStyles;
