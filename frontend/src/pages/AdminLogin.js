import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import './Auth.css';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const result = await login(data.email, data.password);
    if (result.success) {
      // Check if user is admin
      if (result.user?.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        toast.error('Access denied. Admin credentials required.');
        // Logout non-admin users
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card admin-login-card">
        <div className="admin-badge">🔐 Admin Portal</div>
        <h2>Admin Login</h2>
        <p className="admin-subtitle">Access restricted to administrators only</p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              placeholder="admin@example.com"
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              placeholder="Enter admin password"
            />
            {errors.password && <span className="error">{errors.password.message}</span>}
          </div>
          <button type="submit" className="submit-btn admin-submit-btn">Login as Admin</button>
        </form>
        <p className="auth-link">
          Regular user? <Link to="/login">User Login</Link>
        </p>
        <p className="auth-link">
          <Link to="/">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;

