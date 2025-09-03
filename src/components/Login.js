import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';

function Login() {
  return (
    <div className="login-container">
      <h2>Login</h2>
      <div className="input-container">
        <input type="text" placeholder="Username" />
      </div>
      <div className="input-container">
        <input type="password" placeholder="Password" />
      </div>
      <Link to="/WriteBlog">
        <button className="login-button">Login</button>
      </Link>
      <div className="signup-forgot-password">
        <p><Link to="/signup">Sign Up</Link></p>
        <p><a href="/forgot-password">Forgot Password</a></p>
      </div>
    </div>
  );
}

export default Login;
