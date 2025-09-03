// Header.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css'; // Importing the your CSS file

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Bloggo!</h1>
      <nav className="header-nav">
        <ul className="header-list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li> 
          <li><Link to="/categories">Categories</Link></li>
          <li><Link to="/tags">Tags</Link></li>
          <li><Link to="/login" className="login-link">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
