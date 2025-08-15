// src/components/Login.js
import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ onLoginSuccess, switchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleLogin = async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/users/login', {
      email,
      password
    });

    // res.data should be the user object
    if (onLoginSuccess) onLoginSuccess(res.data);
  } catch (err) {
    console.error(err);
    alert('Login failed');
  }
};


  const containerStyle = {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '20px',
    background: '#f8f9fa',
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  };

  const inputStyle = {
    width: '90%',
    padding: '10px',
    margin: '8px 0',
    border: '1px solid #ccc',
    borderRadius: '5px'
  };

  const buttonStyle = {
    padding: '10px 20px',
    background: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px'
  };

  const linkStyle = {
    color: '#28a745',
    cursor: 'pointer',
    marginTop: '15px',
    display: 'block'
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: '#333' }}>Login</h2>
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      /><br/>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      /><br/>
      <button onClick={handleLogin} style={buttonStyle}>
        Log In
      </button>
      <span style={linkStyle} onClick={switchToRegister}>
        Don't have an account? Register
      </span>
    </div>
  );
}
