import React, { useState } from 'react';
import './Login.css';
import ThreeBackground from "./ThreeBackground.js";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegistering) {
      // Registration logic
      if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      try {
        const response = await fetch('http://localhost:5000/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password, email, isAdmin }),
        });
        const data = await response.json();
        if (data.success) {
          alert('Registration successful! Please login.');
          setIsRegistering(false);
          setUsername('');
          setPassword('');
          setConfirmPassword('');
          setEmail('');
        } else {
          alert(data.message);
        }
      } catch (error) {
        alert('Server error');
      }
    } else {
      // Login logic
      try {
        const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password, isAdmin }),
        });
        const data = await response.json();
        if (data.success) {
          onLogin(data.role);
        } else {
          alert(data.message);
        }
      } catch (error) {
        alert('Server error');
      }
    }
  };

  return (


     <div className="login-page">
      <ThreeBackground />
      {/* ✅ 3D Solar System Added */}

      {/* Shooting Stars Animation */}
      <div className="shooting-stars">
        <span onClick={(e) => {
          e.target.classList.add('blast');
          setTimeout(() => e.target.classList.remove('blast'), 1000);
        }}></span>
        <span onClick={(e) => {
          e.target.classList.add('blast');
          setTimeout(() => e.target.classList.remove('blast'), 1000);
        }}></span>
        <span onClick={(e) => {
          e.target.classList.add('blast');
          setTimeout(() => e.target.classList.remove('blast'), 1000);
        }}></span>
        <span onClick={(e) => {
          e.target.classList.add('blast');
          setTimeout(() => e.target.classList.remove('blast'), 1000);
        }}></span>
        <span onClick={(e) => {
          e.target.classList.add('blast');
          setTimeout(() => e.target.classList.remove('blast'), 1000);
        }}></span>
      </div>

      {/* ✅ Transparent Navbar */}
      <nav className="transparent-navbar">
        <img src="/pstlogo.png" alt="logo" className="nav-logo" />
      </nav>

    <div className="login-container">
      <h2>{isRegistering ? 'Register' : (isAdmin ? 'Admin Login' : 'User Login')}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {isRegistering && (
          <>
            <div className="form-group">
              <label>Confirm Password:</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </>
        )}
        {!isRegistering && (
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
              Admin Login
            </label>
          </div>
        )}
        <button type="submit">{isRegistering ? 'Register' : 'Login'}</button>
      </form>
      {/* to remove registration option for admin users */}
      {!isAdmin && (
        <button type="button" onClick={() => setIsRegistering(!isRegistering)}>
          {isRegistering ? 'Back to Login' : 'New User? Register Here'}
        </button>
      )}

      {/* for admin users, registration is not available */}

      {/* <button type="button" onClick={() => setIsRegistering(!isRegistering)}>
  {isRegistering ? 'Back to Login' : 'New User? Register Here'}
</button> */}

    </div>
    </div>
  );
};

export default Login;
