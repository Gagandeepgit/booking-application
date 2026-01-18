import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './MyBookings.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (paymentStatus, bookingStatus) => {
    if (bookingStatus === 'CANCELLED') {
      return <span className="badge cancelled">Cancelled</span>;
    }
    if (paymentStatus === 'PAID') {
      return <span className="badge paid">Confirmed</span>;
    }
    if (paymentStatus === 'PENDING') {
      return <span className="badge pending">Pending Payment</span>;
    }
    return <span className="badge failed">Failed</span>;
  };

  const downloadTicket = (booking) => {
    // Create ticket content
    const ticketContent = `
╔═══════════════════════════════════════════════════════════╗
║                    E-TICKET                                ║
║              Ticket Booking Platform                       ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  Booking ID: ${booking._id}                              ║
║  Transaction ID: ${booking.transactionId || 'N/A'}        ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  ATTRACTION DETAILS                                        ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  ${booking.attractionId?.title || 'Unknown'}             ║
║  📍 ${booking.attractionId?.location || 'N/A'}            ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  BOOKING DETAILS                                          ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  Booking Date: ${formatDate(booking.bookingDate)}         ║
║  Booked On: ${formatDate(booking.createdAt)}              ║
║                                                           ║
║  TICKETS:                                                 ║
${booking.tickets.map((ticket, idx) => `║    ${ticket.quantity}x ${ticket.type} - ₹${ticket.price} each  ║`).join('\n')}
║                                                           ║
║  Total Amount: ₹${booking.totalAmount}                   ║
║  Payment Method: ${booking.paymentMethod}                 ║
║  Status: ${booking.paymentStatus}                         ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  IMPORTANT INFORMATION                                    ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  • Please arrive on time for your booking                 ║
║  • Bring a valid ID for verification                      ║
║  • This ticket is non-transferable                        ║
║  • For queries, contact support                          ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

© ${new Date().getFullYear()} Ticket Booking Platform. All rights reserved.
    `.trim();

    // Create blob and download
    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ticket-${booking._id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Also open print dialog for better formatting
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>E-Ticket - ${booking.attractionId?.title || 'Booking'}</title>
          <style>
            body {
              font-family: 'Courier New', monospace;
              padding: 2rem;
              max-width: 600px;
              margin: 0 auto;
            }
            .ticket {
              border: 3px solid #2c3e50;
              padding: 2rem;
              border-radius: 8px;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #2c3e50;
              padding-bottom: 1rem;
              margin-bottom: 1.5rem;
            }
            .section {
              margin: 1.5rem 0;
              padding: 1rem;
              background: #f8f9fa;
              border-radius: 4px;
            }
            .section h3 {
              margin-top: 0;
              color: #2c3e50;
            }
            .ticket-item {
              padding: 0.5rem 0;
              border-bottom: 1px solid #ddd;
            }
            .total {
              font-size: 1.25rem;
              font-weight: bold;
              color: #27ae60;
              margin-top: 1rem;
            }
            @media print {
              body { margin: 0; padding: 1rem; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="ticket">
            <div class="header">
              <h1>🎫 E-TICKET</h1>
              <p>Ticket Booking Platform</p>
            </div>
            
            <div class="section">
              <h3>Booking Information</h3>
              <p><strong>Booking ID:</strong> ${booking._id}</p>
              <p><strong>Transaction ID:</strong> ${booking.transactionId || 'N/A'}</p>
            </div>

            <div class="section">
              <h3>Attraction Details</h3>
              <p><strong>${booking.attractionId?.title || 'Unknown'}</strong></p>
              <p>📍 ${booking.attractionId?.location || 'N/A'}</p>
            </div>

            <div class="section">
              <h3>Booking Details</h3>
              <p><strong>Booking Date:</strong> ${formatDate(booking.bookingDate)}</p>
              <p><strong>Booked On:</strong> ${formatDate(booking.createdAt)}</p>
              
              <h4>Tickets:</h4>
              ${booking.tickets.map((ticket, idx) => `
                <div class="ticket-item">
                  ${ticket.quantity}x ${ticket.type} @ ₹${ticket.price} = ₹${ticket.quantity * ticket.price}
                </div>
              `).join('')}
              
              <div class="total">
                Total Amount: ₹${booking.totalAmount}
              </div>
              
              <p><strong>Payment Method:</strong> ${booking.paymentMethod}</p>
              <p><strong>Status:</strong> ${booking.paymentStatus}</p>
            </div>

            <div class="section">
              <h3>Important Information</h3>
              <ul>
                <li>Please arrive on time for your booking</li>
                <li>Bring a valid ID for verification</li>
                <li>This ticket is non-transferable</li>
                <li>For queries, contact support</li>
              </ul>
            </div>

            <div style="text-align: center; margin-top: 2rem; color: #7f8c8d; font-size: 0.875rem;">
              <p>© ${new Date().getFullYear()} Ticket Booking Platform. All rights reserved.</p>
            </div>
          </div>
          
          <div class="no-print" style="text-align: center; margin-top: 2rem;">
            <button onclick="window.print()" style="padding: 1rem 2rem; background: #667eea; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; font-weight: bold;">
              🖨️ Print Ticket
            </button>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (loading) {
    return <div className="loading">Loading bookings...</div>;
  }

  return (
    <div className="my-bookings-page">
      <div className="container">
        <h1>My Bookings</h1>
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>You have no bookings yet.</p>
            <Link to="/attractions" className="explore-btn">Explore Attractions</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <h3>{booking.attractionId?.title || 'Unknown Attraction'}</h3>
                  {getStatusBadge(booking.paymentStatus, booking.bookingStatus)}
                </div>
                <div className="booking-details">
                  <p><strong>Booking Date:</strong> {formatDate(booking.bookingDate)}</p>
                  <p><strong>Location:</strong> {booking.attractionId?.location || 'N/A'}</p>
                  <div className="tickets-info">
                    <strong>Tickets:</strong>
                    {booking.tickets.map((ticket, idx) => (
                      <span key={idx} className="ticket-item">
                        {ticket.quantity}x {ticket.type} (₹{ticket.price})
                      </span>
                    ))}
                  </div>
                  <p><strong>Total Amount:</strong> ₹{booking.totalAmount}</p>
                  <p><strong>Payment Method:</strong> {booking.paymentMethod}</p>
                  {booking.transactionId && (
                    <p><strong>Transaction ID:</strong> {booking.transactionId}</p>
                  )}
                  <p><strong>Booked On:</strong> {formatDate(booking.createdAt)}</p>
                </div>
                {booking.paymentStatus === 'PAID' && (
                  <div className="booking-actions">
                    <button
                      onClick={() => downloadTicket(booking)}
                      className="download-btn"
                    >
                      📥 Download E-Ticket
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;

