import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import './ContactUs.css';

const ContactUs = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setSubmitting(true);
    // In a real application, this would send the form data to a backend API
    setTimeout(() => {
      toast.success('Thank you for contacting us! We will get back to you soon.');
      reset();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1>Contact Us</h1>
        <div className="contact-content">
          <div className="contact-info">
            <section>
              <h2>Get in Touch</h2>
              <p>
                We're here to help! If you have any questions, concerns, or feedback, 
                please don't hesitate to reach out to us.
              </p>
            </section>

            <section>
              <h3>Email</h3>
              <p>support@ticketbooking.com</p>
            </section>

            <section>
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
            </section>

            <section>
              <h3>Address</h3>
              <p>
                123 Booking Street<br />
                City, State 12345<br />
                Country
              </p>
            </section>

            <section>
              <h3>Support Hours</h3>
              <p>
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: Closed
              </p>
            </section>
          </div>

          <div className="contact-form-container">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <span className="error">{errors.name.message}</span>}
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                />
                {errors.email && <span className="error">{errors.email.message}</span>}
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <input
                  type="text"
                  {...register('subject', { required: 'Subject is required' })}
                />
                {errors.subject && <span className="error">{errors.subject.message}</span>}
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  rows="6"
                  {...register('message', { required: 'Message is required' })}
                />
                {errors.message && <span className="error">{errors.message.message}</span>}
              </div>

              <button type="submit" disabled={submitting} className="submit-btn">
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

