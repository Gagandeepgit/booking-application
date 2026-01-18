import React from 'react';
import './LegalPages.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <h1>Privacy Policy</h1>
        <div className="content">
          <p><strong>Last Updated:</strong> January 2026</p>

          <section>
            <h2>1. Introduction</h2>
            <p>
              At Ticket Booking Platform, we are committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard 
              your information when you use our ticket booking application.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <h3>2.1 Personal Information</h3>
            <p>We collect the following personal information:</p>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Payment information (processed securely through Razorpay)</li>
            </ul>

            <h3>2.2 Booking Information</h3>
            <p>We collect information about your bookings, including:</p>
            <ul>
              <li>Attraction/event selections</li>
              <li>Ticket quantities and types</li>
              <li>Booking dates</li>
              <li>Transaction details</li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>
            <p>We use the collected information for:</p>
            <ul>
              <li>Processing and managing your bookings</li>
              <li>Processing payments securely</li>
              <li>Sending booking confirmations and updates</li>
              <li>Providing customer support</li>
              <li>Improving our services</li>
              <li>Complying with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2>4. Cookies Usage</h2>
            <p>
              We use cookies and similar tracking technologies to enhance your experience, 
              analyze usage patterns, and improve our services. You can control cookie 
              preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2>5. Payment Data Handling</h2>
            <p>
              All payment transactions are processed securely through Razorpay, a trusted 
              payment gateway. We do not store your complete payment card details on our servers. 
              Payment information is encrypted and handled according to PCI DSS compliance standards.
            </p>
          </section>

          <section>
            <h2>6. Third-Party Services</h2>
            <p>
              We use third-party services including Razorpay for payment processing. 
              These services have their own privacy policies governing the use of your information. 
              We encourage you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2>7. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or destruction. 
              However, no method of transmission over the Internet is 100% secure.
            </p>
          </section>

          <section>
            <h2>8. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent for data processing</li>
            </ul>
          </section>

          <section>
            <h2>9. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the 
              purposes outlined in this Privacy Policy, unless a longer retention period is 
              required by law.
            </p>
          </section>

          <section>
            <h2>10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of 
              any changes by posting the new Privacy Policy on this page and updating the 
              "Last Updated" date.
            </p>
          </section>

          <section>
            <h2>11. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us through 
              our <a href="/contact">Contact Us</a> page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

