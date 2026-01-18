import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Ticket Booking Platform</h1>
          <p>Discover amazing attractions and book your tickets with ease</p>
          <Link to="/attractions" className="cta-button">Explore Attractions</Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎫</div>
              <h3>Easy Booking</h3>
              <p>Book tickets in just a few clicks</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Secure Payments</h3>
              <p>Safe and secure payment options</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Book from any device, anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Instant Confirmation</h3>
              <p>Get instant booking confirmation</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/refund">Refund Policy</Link>
          </div>
          <p className="copyright">© 2026 Ticket Booking Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

