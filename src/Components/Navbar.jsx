import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import './Navbar.css'

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="custom-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand-logo">
          <span className="brand-icon">🛍️</span>
          <span className="brand-text">AURA CLOTHING</span>
        </Link>
        
        {isLoggedIn && (
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/shop" className="nav-link">Shop</Link>
            </li>
            <li className="nav-item">
              <Link to="/on-sale" className="nav-link">On Sale</Link>
            </li>
          </ul>
        )}

        <div className="navbar-actions">
          {isLoggedIn ? (
            <>
              <div className="user-profile">
                <span className="user-avatar">👤</span>
                <span className="user-name">{user?.username}</span>
              </div>
              
              <Link to="/order-summary" className="cart-badge-btn">
                <span className="cart-icon">🛒</span>
                Cart
                {cartItemsCount > 0 && <span className="badge-count">{cartItemsCount}</span>}
              </Link>
              
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
          <Link to="/login" className="login-link-btn">Login</Link>
        )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
