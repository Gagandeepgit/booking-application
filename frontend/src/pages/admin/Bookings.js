import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import './AdminBookings.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings/admin/all`);
      setBookings(response.data);
    } catch (error) {
      toast.error('Error fetching bookings');
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId, bookingStatus, paymentStatus) => {
    try {
      await axios.put(`${API_URL}/bookings/${bookingId}/status`, {
        bookingStatus,
        paymentStatus
      });
      toast.success('Booking status updated');
      fetchBookings();
    } catch (error) {
      toast.error('Error updating booking');
    }
  };

  const confirmCashPayment = async (bookingId) => {
    try {
      await axios.post(`${API_URL}/payments/cash-confirm`, { bookingId });
      toast.success('Cash payment confirmed');
      fetchBookings();
    } catch (error) {
      toast.error('Error confirming payment');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading bookings...</div>;
  }

  return (
    <div className="admin-bookings">
      <div className="container">
        <h1>Manage Bookings</h1>
        <div className="bookings-table">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-row">
              <div className="booking-info">
                <h3>{booking.attractionId?.title || 'Unknown'}</h3>
                <p><strong>User:</strong> {booking.userId?.name} ({booking.userId?.email})</p>
                <p><strong>Booking Date:</strong> {formatDate(booking.bookingDate)}</p>
                <p><strong>Total:</strong> ₹{booking.totalAmount}</p>
                <p><strong>Payment Method:</strong> {booking.paymentMethod}</p>
                <p><strong>Status:</strong> {booking.bookingStatus} / {booking.paymentStatus}</p>
                {booking.transactionId && <p><strong>Transaction ID:</strong> {booking.transactionId}</p>}
              </div>
              <div className="booking-actions">
                {booking.paymentMethod === 'CASH' && booking.paymentStatus === 'PENDING' && (
                  <button
                    onClick={() => confirmCashPayment(booking._id)}
                    className="confirm-btn"
                  >
                    Confirm Cash Payment
                  </button>
                )}
                {booking.bookingStatus === 'CONFIRMED' && (
                  <button
                    onClick={() => updateBookingStatus(booking._id, 'CANCELLED', booking.paymentStatus)}
                    className="cancel-btn"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;

