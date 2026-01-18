import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './AttractionDetail.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AttractionDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [attraction, setAttraction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchAttraction();
  }, [id]);

  const fetchAttraction = async () => {
    try {
      const response = await axios.get(`${API_URL}/attractions/${id}`);
      setAttraction(response.data);
    } catch (error) {
      toast.error('Error loading attraction details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="attraction-detail">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading attraction details...</p>
        </div>
      </div>
    );
  }

  if (!attraction) {
    return (
      <div className="attraction-detail">
        <div className="error-container">
          <h2>Attraction Not Found</h2>
          <p>The attraction you're looking for doesn't exist.</p>
          <Link to="/attractions" className="back-link">← Back to Attractions</Link>
        </div>
      </div>
    );
  }

  const images = attraction.images && attraction.images.length > 0 
    ? attraction.images 
    : ['https://via.placeholder.com/800x400?text=No+Image'];

  return (
    <div className="attraction-detail">
      <div className="container">
        <Link to="/attractions" className="back-button">← Back to Attractions</Link>
        
        <div className="detail-content">
          <div className="image-section">
            <div className="main-image">
              <img 
                src={images[selectedImage]} 
                alt={attraction.title}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x400?text=No+Image';
                }}
              />
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails">
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${attraction.title} ${idx + 1}`}
                    className={selectedImage === idx ? 'active' : ''}
                    onClick={() => setSelectedImage(idx)}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150x100?text=No+Image';
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="info-section">
            <div className="info-header">
              <div>
                <span className="category-badge">{attraction.category}</span>
                <h1>{attraction.title}</h1>
                <p className="location">📍 {attraction.location}</p>
              </div>
            </div>

            <div className="description-section">
              <h2>About</h2>
              <p>{attraction.description}</p>
            </div>

            {attraction.ticketTypes && attraction.ticketTypes.length > 0 && (
              <div className="ticket-types-section">
                <h2>Ticket Options</h2>
                <div className="ticket-types-grid">
                  {attraction.ticketTypes.map((ticket, idx) => (
                    <div key={idx} className="ticket-type-card">
                      <div className="ticket-header">
                        <h3>{ticket.name}</h3>
                        <span className="ticket-price">₹{ticket.price}</span>
                      </div>
                      <div className="ticket-availability">
                        {ticket.availableQuantity > 0 ? (
                          <span className="available">✓ {ticket.availableQuantity} available</span>
                        ) : (
                          <span className="sold-out">Sold Out</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="action-section">
              {user ? (
                <Link to={`/booking/${id}`} className="book-now-btn">
                  Book Now →
                </Link>
              ) : (
                <div className="login-prompt">
                  <p>Please login to book tickets</p>
                  <Link to="/login" className="login-btn">Login</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttractionDetail;
