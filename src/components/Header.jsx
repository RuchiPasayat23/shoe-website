import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>👟 ShoeHub</h1>
        </Link>
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/shop?filter=sale">Sale</Link>
          <Link to="#contact">Contact</Link>
        </nav>
        <div className="header-right">
          <Link to="/cart" className="cart-icon">
            🛒 Cart ({cartCount})
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;