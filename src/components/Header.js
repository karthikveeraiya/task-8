import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';

function Header() {
  const { user, cart, getCartItemsCount, logout } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <h2>EcoShop</h2>
          </Link>

          {/* Search Bar */}
          <form className="nav-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">
              <Search size={20} />
            </button>
          </form>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <Link to="/products">Products</Link>
            {user ? (
              <>
                <Link to="/orders">Orders</Link>
                <Link to="/profile">Profile</Link>
                <button onClick={handleLogout} className="btn btn-outline">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
            <Link to="/cart" className="cart-link">
              <ShoppingCart size={20} />
              {getCartItemsCount() > 0 && (
                <span className="cart-count">{getCartItemsCount()}</span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <Link to="/products" onClick={toggleMenu}>Products</Link>
            {user ? (
              <>
                <Link to="/orders" onClick={toggleMenu}>Orders</Link>
                <Link to="/profile" onClick={toggleMenu}>Profile</Link>
                <button onClick={() => { handleLogout(); toggleMenu(); }}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={toggleMenu}>Login</Link>
                <Link to="/register" onClick={toggleMenu}>Register</Link>
              </>
            )}
            <Link to="/cart" onClick={toggleMenu}>
              <ShoppingCart size={20} />
              Cart ({getCartItemsCount()})
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
