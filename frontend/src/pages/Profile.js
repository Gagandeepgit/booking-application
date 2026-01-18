import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import './Profile.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Profile = () => {
  const { user, fetchUser } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || ''
    }
  });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await axios.put(`${API_URL}/auth/profile`, data);
      await fetchUser();
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="profile-page">
      <div className="container">
        <h1>My Profile</h1>
        <div className="profile-card">
          <div className="profile-info">
            <div className="info-item">
              <label>Email</label>
              <p>{user.email}</p>
            </div>
            <div className="info-item">
              <label>Role</label>
              <p className="role-badge">{user.role}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
            <h2>Update Profile</h2>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                defaultValue={user.name}
              />
              {errors.name && <span className="error">{errors.name.message}</span>}
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                {...register('phone')}
                defaultValue={user.phone}
              />
            </div>
            <button type="submit" disabled={loading} className="update-btn">
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;

