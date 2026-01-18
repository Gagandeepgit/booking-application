import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import './Booking.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const RAZORPAY_KEY = process.env.REACT_APP_RAZORPAY_KEY_ID || '';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [attraction, setAttraction] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [tickets, setTickets] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('RAZORPAY');
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchAttraction();
  }, [id]);

  const fetchAttraction = async () => {
    try {
      const response = await axios.get(`${API_URL}/attractions/${id}`);
      setAttraction(response.data);
      if (response.data.ticketTypes) {
        setTickets(response.data.ticketTypes.map(t => ({ 
          type: t.name, 
          quantity: 0, 
          price: t.price,
          availableQuantity: t.availableQuantity
        })));
      }
    } catch (error) {
      toast.error('Error loading attraction');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (index, value) => {
    const newTickets = [...tickets];
    const quantity = parseInt(value) || 0;
    if (quantity >= 0 && quantity <= newTickets[index].availableQuantity) {
      newTickets[index].quantity = quantity;
      setTickets(newTickets);
    }
  };

  const calculateTotal = () => {
    return tickets.reduce((sum, ticket) => sum + (ticket.price * ticket.quantity), 0);
  };

  const getTotalTickets = () => {
    return tickets.reduce((sum, ticket) => sum + ticket.quantity, 0);
  };

  const handleBooking = async () => {
    if (!bookingDate) {
      toast.error('Please select a booking date');
      return;
    }

    const selectedTickets = tickets.filter(t => t.quantity > 0);
    if (selectedTickets.length === 0) {
      toast.error('Please select at least one ticket');
      return;
    }

    const totalTickets = getTotalTickets();
    if (totalTickets === 0) {
      toast.error('Please select at least one ticket');
      return;
    }

    setProcessing(true);

    try {
      const bookingResponse = await axios.post(`${API_URL}/bookings`, {
        attractionId: id,
        bookingDate,
        tickets: selectedTickets,
        paymentMethod
      });

      const booking = bookingResponse.data;

      if (paymentMethod === 'CASH') {
        toast.success('Booking created! Please pay at the counter.');
        navigate('/my-bookings');
      } else {
        const orderResponse = await axios.post(`${API_URL}/payments/create-order`, {
          bookingId: booking._id,
          amount: booking.totalAmount
        });

        const { orderId, amount, keyId } = orderResponse.data;

        const options = {
          key: keyId || RAZORPAY_KEY,
          amount: amount,
          currency: 'INR',
          name: 'Ticket Booking',
          description: `Booking for ${attraction.title}`,
          order_id: orderId,
          handler: async function (response) {
            try {
              await axios.post(`${API_URL}/payments/verify`, {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                bookingId: booking._id
              });
              toast.success('Payment successful! Booking confirmed.');
              navigate('/my-bookings');
            } catch (error) {
              toast.error('Payment verification failed');
            }
          },
          prefill: {
            name: user.name,
            email: user.email,
            contact: user.phone || ''
          },
          theme: {
            color: '#667eea'
          }
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
        razorpay.on('payment.failed', function (response) {
          toast.error('Payment failed. Please try again.');
          setProcessing(false);
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="booking-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!attraction) {
    return (
      <div className="booking-page">
        <div className="error-container">
          <h2>Attraction Not Found</h2>
          <Link to="/attractions" className="back-link">← Back to Attractions</Link>
        </div>
      </div>
    );
  }

  const totalAmount = calculateTotal();
  const totalTickets = getTotalTickets();
  const minDate = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="booking-page">
      <div className="container">
        <Link to={`/attractions/${id}`} className="back-button">← Back to Details</Link>
        
        <div className="booking-layout">
          <div className="booking-summary">
            <div className="summary-card">
              <h2>Booking Summary</h2>
              {attraction.images && attraction.images.length > 0 && (
                <img 
                  src={attraction.images[0]} 
                  alt={attraction.title}
                  className="summary-image"
                />
              )}
              <h3>{attraction.title}</h3>
              <p className="summary-location">📍 {attraction.location}</p>
              <div className="summary-date">
                <strong>Selected Date:</strong>
                <span>{bookingDate || 'Not selected'}</span>
              </div>
              <div className="summary-tickets">
                <strong>Total Tickets:</strong>
                <span>{totalTickets}</span>
              </div>
            </div>
          </div>

          <div className="booking-form-section">
            <div className="form-card">
              <h1>Complete Your Booking</h1>
              
              <div className="form-section">
                <label className="section-label">📅 Select Date</label>
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  min={minDate}
                  max={maxDate}
                  required
                  className="date-input"
                />
                <p className="help-text">Bookings available up to 90 days in advance</p>
              </div>

              <div className="form-section">
                <label className="section-label">🎫 Select Tickets</label>
                <div className="tickets-container">
                  {tickets.map((ticket, index) => (
                    <div key={index} className="ticket-card">
                      <div className="ticket-info">
                        <div className="ticket-name-section">
                          <h4>{ticket.type}</h4>
                          <span className="ticket-price">₹{ticket.price}</span>
                        </div>
                        <div className="ticket-availability-info">
                          {ticket.availableQuantity > 0 ? (
                            <span className="available-badge">
                              {ticket.availableQuantity} available
                            </span>
                          ) : (
                            <span className="sold-out-badge">Sold Out</span>
                          )}
                        </div>
                      </div>
                      <div className="quantity-section">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(index, ticket.quantity - 1)}
                          disabled={ticket.quantity <= 0 || ticket.availableQuantity === 0}
                          className="quantity-btn"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          value={ticket.quantity}
                          onChange={(e) => handleQuantityChange(index, e.target.value)}
                          min="0"
                          max={ticket.availableQuantity}
                          disabled={ticket.availableQuantity === 0}
                          className="quantity-input"
                        />
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(index, ticket.quantity + 1)}
                          disabled={ticket.quantity >= ticket.availableQuantity || ticket.availableQuantity === 0}
                          className="quantity-btn"
                        >
                          +
                        </button>
                      </div>
                      {ticket.quantity > 0 && (
                        <div className="ticket-subtotal">
                          Subtotal: ₹{ticket.price * ticket.quantity}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-section">
                <label className="section-label">💳 Payment Method</label>
                <div className="payment-methods">
                  <label className={`payment-option ${paymentMethod === 'RAZORPAY' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      value="RAZORPAY"
                      checked={paymentMethod === 'RAZORPAY'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">💳</span>
                      <div>
                        <strong>Online Payment</strong>
                        <p>Pay securely with Razorpay</p>
                      </div>
                    </div>
                  </label>
                  <label className={`payment-option ${paymentMethod === 'CASH' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      value="CASH"
                      checked={paymentMethod === 'CASH'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">💵</span>
                      <div>
                        <strong>Cash Payment</strong>
                        <p>Pay at the counter</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="total-section">
                <div className="total-row">
                  <span>Tickets ({totalTickets})</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="total-row total-final">
                  <span>Total Amount</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>

              <button
                onClick={handleBooking}
                disabled={processing || totalAmount === 0 || !bookingDate}
                className="book-button"
              >
                {processing ? (
                  <>
                    <span className="spinner-small"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    {paymentMethod === 'RAZORPAY' ? '💳 Pay Now' : '✓ Confirm Booking'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
