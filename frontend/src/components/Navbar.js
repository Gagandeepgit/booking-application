import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎟️ Ticket Booking
        </Link>
        <ul className="navbar-menu">
          <li><Link to="/attractions">Attractions</Link></li>
          {user ? (
            <>
              {user.role !== 'ADMIN' && (
                <li><Link to="/my-bookings">My Bookings</Link></li>
              )}
              <li><Link to="/profile">Profile</Link></li>
              {user.role === 'ADMIN' && (
                <>
                  <li><Link to="/admin/dashboard">Dashboard</Link></li>
                  <li><Link to="/admin/attractions" className="admin-nav-link">➕ Add Attractions</Link></li>
                </>
              )}
              <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">User Login</Link></li>
              <li><Link to="/admin/login">Admin Login</Link></li>
              <li><Link to="/register" className="register-btn">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

