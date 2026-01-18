import React from 'react';
import './LegalPages.css';

const RefundPolicy = () => {
  return (
    <div className="legal-page">
      <div className="container">
        <h1>Refund & Cancellation Policy</h1>
        <div className="content">
          <p><strong>Last Updated:</strong> January 2026</p>

          <section>
            <h2>1. Refund Eligibility</h2>
            <p>
              Refunds may be available under the following circumstances:
            </p>
            <ul>
              <li>Cancellation by the attraction/event provider</li>
              <li>Technical errors in booking processing</li>
              <li>Duplicate bookings due to system errors</li>
              <li>Cancellation requests made within the specified time frame</li>
            </ul>
          </section>

          <section>
            <h2>2. Cancellation Timeframes</h2>
            <h3>2.1 Online Payments (Razorpay)</h3>
            <ul>
              <li>Cancellations made 48 hours before the booking date: Full refund</li>
              <li>Cancellations made 24-48 hours before: 50% refund</li>
              <li>Cancellations made less than 24 hours before: No refund</li>
            </ul>

            <h3>2.2 Cash Payments</h3>
            <ul>
              <li>Cancellations must be made at least 24 hours before the booking date</li>
              <li>Refunds will be processed at the counter or via bank transfer</li>
              <li>Processing time: 5-7 business days</li>
            </ul>
          </section>

          <section>
            <h2>3. Processing Time</h2>
            <p>
              Refunds are typically processed within 5-10 business days after approval. 
              The actual credit to your account may take additional time depending on your 
              bank or payment method.
            </p>
          </section>

          <section>
            <h2>4. Partial Refunds</h2>
            <p>
              In certain circumstances, partial refunds may be issued:
            </p>
            <ul>
              <li>If only a portion of tickets are cancelled</li>
              <li>If cancellation is made within the partial refund timeframe</li>
              <li>If service charges or fees are non-refundable</li>
            </ul>
          </section>

          <section>
            <h2>5. Full Refund Rules</h2>
            <p>
              Full refunds are available when:
            </p>
            <ul>
              <li>The attraction/event is cancelled by the provider</li>
              <li>There is a technical error in booking processing</li>
              <li>Cancellation is made within the full refund timeframe</li>
              <li>Duplicate bookings occur due to system errors</li>
            </ul>
          </section>

          <section>
            <h2>6. Razorpay Transaction Handling</h2>
            <p>
              For online payments processed through Razorpay:
            </p>
            <ul>
              <li>Refunds will be processed to the original payment method</li>
              <li>Razorpay may charge a processing fee (if applicable)</li>
              <li>Refund status can be tracked through your booking history</li>
              <li>In case of payment failures, automatic refunds are processed within 7-10 days</li>
            </ul>
          </section>

          <section>
            <h2>7. Non-Refundable Items</h2>
            <p>The following are generally non-refundable:</p>
            <ul>
              <li>Service charges or convenience fees</li>
              <li>Bookings cancelled after the specified deadline</li>
              <li>No-show bookings</li>
              <li>Bookings used or partially used</li>
            </ul>
          </section>

          <section>
            <h2>8. How to Request a Refund</h2>
            <ol>
              <li>Log in to your account</li>
              <li>Go to "My Bookings"</li>
              <li>Select the booking you wish to cancel</li>
              <li>Click "Request Cancellation"</li>
              <li>Follow the instructions to complete the cancellation</li>
            </ol>
            <p>
              Alternatively, contact our support team through the <a href="/contact">Contact Us</a> page.
            </p>
          </section>

          <section>
            <h2>9. Refund Disputes</h2>
            <p>
              If you believe you are entitled to a refund that has not been processed, 
              please contact our customer support team. We will review your case and respond 
              within 5-7 business days.
            </p>
          </section>

          <section>
            <h2>10. Special Circumstances</h2>
            <p>
              In cases of natural disasters, pandemics, or other force majeure events, 
              refund policies may be adjusted. We will communicate any changes through 
              our platform and via email.
            </p>
          </section>

          <section>
            <h2>11. Contact for Refunds</h2>
            <p>
              For refund inquiries or assistance, please contact us through our 
              <a href="/contact">Contact Us</a> page or email support.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;

