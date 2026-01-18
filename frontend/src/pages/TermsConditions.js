import React from 'react';
import './LegalPages.css';

const TermsConditions = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <h1>Terms & Conditions</h1>
        <div className="content">
          <p><strong>Last Updated:</strong> January 2026</p>

          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Ticket Booking Platform, you accept and agree to be 
              bound by these Terms & Conditions. If you do not agree with any part of these 
              terms, you must not use our services.
            </p>
          </section>

          <section>
            <h2>2. Ticket Usage Rules</h2>
            <ul>
              <li>Tickets are valid only for the date and attraction/event specified</li>
              <li>Tickets are non-transferable unless otherwise stated</li>
              <li>You must present valid identification when required</li>
              <li>Entry may be refused if tickets are damaged, altered, or invalid</li>
              <li>Resale of tickets may be prohibited</li>
            </ul>
          </section>

          <section>
            <h2>3. Booking and Payment Terms</h2>
            <ul>
              <li>All bookings are subject to availability</li>
              <li>Prices are subject to change without notice until booking is confirmed</li>
              <li>Payment must be completed to confirm your booking</li>
              <li>We accept online payments via Razorpay and cash payments at the counter</li>
              <li>For cash payments, payment must be completed within the specified time</li>
            </ul>
          </section>

          <section>
            <h2>4. Cancellation & Refund Policy</h2>
            <p>
              Please refer to our <a href="/refund">Refund & Cancellation Policy</a> for 
              detailed information about cancellations and refunds.
            </p>
          </section>

          <section>
            <h2>5. User Responsibilities</h2>
            <ul>
              <li>You must provide accurate and complete information when booking</li>
              <li>You are responsible for maintaining the confidentiality of your account</li>
              <li>You must not use the platform for any illegal or unauthorized purpose</li>
              <li>You must comply with all applicable laws and regulations</li>
              <li>You are responsible for all activities under your account</li>
            </ul>
          </section>

          <section>
            <h2>6. Liability Disclaimer</h2>
            <p>
              Ticket Booking Platform acts as an intermediary between users and attraction/event 
              providers. We are not responsible for:
            </p>
            <ul>
              <li>Any changes or cancellations made by the attraction/event provider</li>
              <li>Any loss, injury, or damage occurring at the attraction/event venue</li>
              <li>Any disputes between users and attraction/event providers</li>
              <li>Technical issues beyond our reasonable control</li>
            </ul>
          </section>

          <section>
            <h2>7. Intellectual Property</h2>
            <p>
              All content on this platform, including text, graphics, logos, and software, 
              is the property of Ticket Booking Platform or its licensors and is protected 
              by copyright and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2>8. Prohibited Activities</h2>
            <p>You must not:</p>
            <ul>
              <li>Use the platform for any fraudulent or illegal purpose</li>
              <li>Attempt to gain unauthorized access to the platform</li>
              <li>Interfere with or disrupt the platform's operation</li>
              <li>Use automated systems to access the platform without permission</li>
              <li>Copy, modify, or distribute platform content without authorization</li>
            </ul>
          </section>

          <section>
            <h2>9. Account Termination</h2>
            <p>
              We reserve the right to suspend or terminate your account if you violate these 
              Terms & Conditions or engage in any fraudulent or illegal activity.
            </p>
          </section>

          <section>
            <h2>10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms & Conditions at any time. 
              Continued use of the platform after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2>11. Governing Law</h2>
            <p>
              These Terms & Conditions are governed by and construed in accordance with applicable 
              laws. Any disputes will be subject to the exclusive jurisdiction of the courts.
            </p>
          </section>

          <section>
            <h2>12. Contact Us</h2>
            <p>
              For questions about these Terms & Conditions, please contact us through 
              our <a href="/contact">Contact Us</a> page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;

