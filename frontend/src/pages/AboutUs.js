import React from 'react';
import './LegalPages.css';

const AboutUs = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <h1>About Us</h1>
        <div className="content">
          <section>
            <h2>Our Mission</h2>
            <p>
              At Ticket Booking Platform, our mission is to provide a seamless and convenient 
              ticket booking experience for attractions and events. We strive to make it easy 
              for users to discover, book, and enjoy amazing experiences while ensuring secure 
              transactions and excellent customer service.
            </p>
          </section>

          <section>
            <h2>Who We Are</h2>
            <p>
              We are a modern ticket booking platform dedicated to connecting users with 
              exciting attractions and events. Our platform offers a user-friendly interface 
              that simplifies the booking process, making it accessible to everyone.
            </p>
          </section>

          <section>
            <h2>Our Services</h2>
            <ul>
              <li>Easy online ticket booking for various attractions and events</li>
              <li>Secure payment processing through Razorpay</li>
              <li>Cash payment option for on-site transactions</li>
              <li>Real-time booking management and confirmation</li>
              <li>Comprehensive admin dashboard for attraction management</li>
              <li>24/7 customer support</li>
            </ul>
          </section>

          <section>
            <h2>Contact Information</h2>
            <p>
              For any inquiries or support, please visit our <a href="/contact">Contact Us</a> page 
              or reach out to us through the provided contact details.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

