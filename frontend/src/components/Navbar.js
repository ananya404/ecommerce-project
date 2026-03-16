import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { count } = useCart();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">Shopify<span className="logo-accent">.</span></span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={pathname === '/' ? 'nav-link active' : 'nav-link'}>Shop</Link>
          <Link to="/orders" className={pathname.startsWith('/orders') ? 'nav-link active' : 'nav-link'}>Orders</Link>
        </div>

        <Link to="/cart" className="nav-cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {count > 0 && <span className="cart-badge">{count}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
