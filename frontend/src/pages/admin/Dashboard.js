import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Admin.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/dashboard`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (!stats) {
    return <div className="error">Failed to load dashboard data</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Bookings</h3>
            <p className="stat-value">{stats.totalBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Confirmed</h3>
            <p className="stat-value">{stats.confirmedBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Paid</h3>
            <p className="stat-value">{stats.paidBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Payments</h3>
            <p className="stat-value">{stats.pendingPayments}</p>
          </div>
          <div className="stat-card revenue">
            <h3>Total Revenue</h3>
            <p className="stat-value">₹{stats.totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Daily Revenue (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.dailyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#3498db" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-section">
          <h2>Popular Attractions</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.popularAttractions}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="title" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="#27ae60" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-section">
          <h2>Recent Bookings</h2>
          <div className="recent-bookings">
            {stats.recentBookings.slice(0, 5).map((booking) => (
              <div key={booking._id} className="booking-item">
                <div>
                  <strong>{booking.attractionId?.title || 'Unknown'}</strong>
                  <p>{booking.userId?.name} - ₹{booking.totalAmount}</p>
                </div>
                <span className={`status ${booking.paymentStatus.toLowerCase()}`}>
                  {booking.paymentStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-links">
          <Link to="/admin/attractions" className="admin-link primary-link">
            ➕ Add & Manage Attractions
          </Link>
          <Link to="/admin/bookings" className="admin-link">Manage Bookings</Link>
          <Link to="/admin/users" className="admin-link">Manage Users</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

