import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Attractions.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Attractions = () => {
  const [attractions, setAttractions] = useState([]);
  const [filteredAttractions, setFilteredAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchAttractions();
  }, []);

  useEffect(() => {
    filterAttractions();
  }, [searchTerm, selectedCategory, attractions]);

  const fetchAttractions = async () => {
    try {
      const response = await axios.get(`${API_URL}/attractions`);
      setAttractions(response.data);
      setFilteredAttractions(response.data);
    } catch (error) {
      console.error('Error fetching attractions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAttractions = () => {
    let filtered = attractions;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(attr => attr.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(attr =>
        attr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attr.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attr.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredAttractions(filtered);
  };

  const categories = ['All', ...new Set(attractions.map(attr => attr.category).filter(Boolean))];

  if (loading) {
    return (
      <div className="attractions-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading attractions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="attractions-page">
      <div className="container">
        <div className="page-header">
          <h1>Explore Attractions</h1>
          <p className="subtitle">Discover amazing places and book your tickets</p>
        </div>

        <div className="filters-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search attractions, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="category-filter">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredAttractions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎫</div>
            <h3>No Attractions Found</h3>
            <p>
              {attractions.length === 0
                ? 'No attractions available at the moment.'
                : 'Try adjusting your search or filter criteria.'}
            </p>
          </div>
        ) : (
          <>
            <div className="results-count">
              Showing {filteredAttractions.length} of {attractions.length} attractions
            </div>
            <div className="attractions-grid">
              {filteredAttractions.map((attraction) => (
                <Link
                  key={attraction._id}
                  to={`/attractions/${attraction._id}`}
                  className="attraction-card"
                >
                  <div className="card-image-wrapper">
                    {attraction.images && attraction.images.length > 0 ? (
                      <img 
                        src={attraction.images[0]} 
                        alt={attraction.title}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                        }}
                      />
                    ) : (
                      <div className="placeholder-image">
                        <span>🎫</span>
                      </div>
                    )}
                    <div className="card-overlay">
                      <span className="view-details">View Details →</span>
                    </div>
                  </div>
                  <div className="card-content">
                    <div className="card-header">
                      <h3>{attraction.title}</h3>
                      <span className="category-badge">{attraction.category}</span>
                    </div>
                    <p className="location">📍 {attraction.location}</p>
                    {attraction.ticketTypes && attraction.ticketTypes.length > 0 && (
                      <div className="card-footer">
                        <span className="ticket-info">
                          {attraction.ticketTypes.length} ticket type{attraction.ticketTypes.length > 1 ? 's' : ''}
                        </span>
                        <span className="price">
                          From ₹{Math.min(...attraction.ticketTypes.map(t => t.price))}
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Attractions;
