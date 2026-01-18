import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useForm, useFieldArray } from 'react-hook-form';
import './AdminAttractions.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminAttractions = () => {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAttraction, setEditingAttraction] = useState(null);
  const { register, handleSubmit, reset, control, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      description: '',
      location: '',
      category: '',
      images: [''],
      ticketTypes: [{ name: '', price: '', availableQuantity: '' }]
    }
  });

  const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
    control,
    name: 'images'
  });

  const { fields: ticketFields, append: appendTicket, remove: removeTicket } = useFieldArray({
    control,
    name: 'ticketTypes'
  });

  useEffect(() => {
    fetchAttractions();
  }, []);

  const fetchAttractions = async () => {
    try {
      // Admin endpoint to fetch all attractions (including inactive)
      const response = await axios.get(`${API_URL}/attractions/admin/all`);
      setAttractions(response.data);
    } catch (error) {
      toast.error('Error fetching attractions');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      const ticketTypes = data.ticketTypes
        .filter(t => t.name && t.price && t.availableQuantity)
        .map(t => ({
          name: t.name.trim(),
          price: parseFloat(t.price),
          availableQuantity: parseInt(t.availableQuantity)
        }));

      if (ticketTypes.length === 0) {
        toast.error('Please add at least one ticket type');
        return;
      }

      // Process images - handle both URLs and base64 data URLs
      let images = data.images
        .filter(img => img && img.trim())
        .map(img => {
          const trimmed = img.trim();
          // If it's a base64 data URL, convert to regular URL or use placeholder
          // In production, upload to cloud storage (Cloudinary, AWS S3, etc.)
          if (trimmed.startsWith('data:image/')) {
            // For demo: Use placeholder. In production, upload to cloud storage
            // Base64 images are too large for MongoDB, so we'll use placeholder
            toast.info('Image uploaded! For production, integrate with cloud storage (Cloudinary/AWS S3).');
            return 'https://via.placeholder.com/800x400?text=Uploaded+Image';
          }
          return trimmed; // Regular URL
        });

      const attractionData = {
        title: data.title.trim(),
        description: data.description.trim(),
        location: data.location.trim(),
        category: data.category.trim(),
        ticketTypes,
        images: images.length > 0 ? images : ['https://via.placeholder.com/800x400?text=No+Image'],
        isActive: true
      };

      if (editingAttraction) {
        await axios.put(`${API_URL}/attractions/${editingAttraction._id}`, attractionData);
        toast.success('Attraction updated successfully');
      } else {
        await axios.post(`${API_URL}/attractions`, attractionData);
        toast.success('Attraction created successfully');
      }

      reset();
      setShowForm(false);
      setEditingAttraction(null);
      fetchAttractions();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error saving attraction');
    }
  };

  const handleEdit = (attraction) => {
    setEditingAttraction(attraction);
    const images = attraction.images && attraction.images.length > 0
      ? attraction.images
      : [''];

    const ticketTypes = attraction.ticketTypes && attraction.ticketTypes.length > 0
      ? attraction.ticketTypes.map(t => ({
        name: t.name,
        price: t.price.toString(),
        availableQuantity: t.availableQuantity.toString()
      }))
      : [{ name: '', price: '', availableQuantity: '' }];

    reset({
      title: attraction.title,
      description: attraction.description,
      location: attraction.location,
      category: attraction.category,
      images,
      ticketTypes
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this attraction?')) {
      try {
        await axios.delete(`${API_URL}/attractions/${id}`);
        toast.success('Attraction deleted successfully');
        fetchAttractions();
      } catch (error) {
        toast.error('Error deleting attraction');
      }
    }
  };

  const handleImageUpload = async (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    try {
      // For now, convert to base64 data URL (for demo purposes)
      // In production, upload to cloud storage (Cloudinary, AWS S3, etc.)
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        // Update the form value using setValue
        setValue(`images.${index}`, base64String);
        toast.success('Image loaded! You can also paste image URLs directly.');
      };
      reader.onerror = () => {
        toast.error('Error reading image file');
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error('Error processing image');
    }

    // Reset file input
    e.target.value = '';
  };

  const clearImagePreview = (index) => {
    setValue(`images.${index}`, '');
  };

  if (loading) {
    return (
      <div className="admin-attractions">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading attractions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-attractions">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Manage Attractions</h1>
            <p className="subtitle">Add, edit, or remove attractions</p>
          </div>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingAttraction(null);
              reset({
                title: '',
                description: '',
                location: '',
                category: '',
                images: [''],
                ticketTypes: [{ name: '', price: '', availableQuantity: '' }]
              });
            }}
            className={`add-btn ${showForm ? 'cancel-btn' : ''}`}
            type="button"
            style={{
              fontSize: '1.25rem',
              padding: '1.25rem 2.5rem',
              minWidth: '250px'
            }}
          >
            {showForm ? '✕ Cancel' : '➕ Add New Attraction'}
          </button>
        </div>

        {!showForm && (
          <div className="action-banner">
            <div className="banner-content">
              <span className="banner-icon">🎫</span>
              <div>
                <h3>Ready to add an attraction?</h3>
                <p>Click the button above to create a new attraction</p>
              </div>
            </div>
          </div>
        )}

        {!showForm && attractions.length === 0 && (
          <div className="empty-state-prompt">
            <div className="empty-icon-large">🎫</div>
            <h2>No Attractions Yet</h2>
            <p>Get started by adding your first attraction</p>
            <button
              onClick={() => {
                setShowForm(true);
                setEditingAttraction(null);
                reset({
                  title: '',
                  description: '',
                  location: '',
                  category: '',
                  images: [''],
                  ticketTypes: [{ name: '', price: '', availableQuantity: '' }]
                });
              }}
              className="add-btn-large"
              type="button"
            >
              ➕ Create Your First Attraction
            </button>
          </div>
        )}

        {showForm && (
          <div className="form-wrapper">
            <form onSubmit={handleSubmit(onSubmit)} className="attraction-form">
              <div className="form-header">
                <h2>{editingAttraction ? '✏️ Edit Attraction' : '➕ Add New Attraction'}</h2>
                <p className="form-subtitle">Fill in the details below to add a new attraction</p>
              </div>

              <div className="form-section">
                <div className="form-row">
                  <div className="form-group">
                    <label>Title *</label>
                    <input
                      {...register('title', { required: 'Title is required' })}
                      placeholder="e.g., Grand Canyon Tour"
                    />
                    {errors.title && <span className="error">{errors.title.message}</span>}
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <select {...register('category', { required: 'Category is required' })}>
                      <option value="">Select category</option>
                      <option value="Adventure">Adventure</option>
                      <option value="Nature">Nature</option>
                      <option value="Historical">Historical</option>
                      <option value="Entertainment">Entertainment</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Family">Family</option>
                      <option value="Sports">Sports</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.category && <span className="error">{errors.category.message}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Location *</label>
                  <input
                    {...register('location', { required: 'Location is required' })}
                    placeholder="e.g., New York, USA"
                  />
                  {errors.location && <span className="error">{errors.location.message}</span>}
                </div>

                <div className="form-group">
                  <label>Description *</label>
                  <textarea
                    {...register('description', { required: 'Description is required' })}
                    rows="5"
                    placeholder="Describe the attraction in detail..."
                  />
                  {errors.description && <span className="error">{errors.description.message}</span>}
                </div>

                <div className="form-group">
                  <label>Images (URLs or Upload)</label>
                  <p className="help-text">Enter image URLs or use the upload button to select images</p>
                  {imageFields.map((field, index) => (
                    <div key={field.id} className="image-input-group">
                      <input
                        {...register(`images.${index}`)}
                        placeholder="https://example.com/image.jpg"
                        className="image-input"
                        type="url"
                      />
                      <input
                        type="file"
                        accept="image/*"
                        className="file-input"
                        id={`file-input-${index}`}
                        onChange={(e) => handleImageUpload(e, index)}
                        style={{ display: 'none' }}
                      />
                      <label htmlFor={`file-input-${index}`} className="upload-btn">
                        📤 Upload
                      </label>
                      {watch(`images.${index}`) && (watch(`images.${index}`).startsWith('data:image/') || watch(`images.${index}`).startsWith('http')) && (
                        <div className="image-preview">
                          <img
                            src={watch(`images.${index}`)}
                            alt="Preview"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => clearImagePreview(index)}
                            className="clear-preview-btn"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                      {index === imageFields.length - 1 && (
                        <button
                          type="button"
                          onClick={() => appendImage('')}
                          className="add-image-btn"
                        >
                          + Add Image
                        </button>
                      )}
                      {imageFields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="remove-btn"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <div className="image-help">
                    <p><strong>Tip:</strong> You can paste image URLs directly or click "Upload" to select files from your computer.</p>
                    <p>For production, consider using services like Cloudinary, AWS S3, or ImgBB for image hosting.</p>
                  </div>
                </div>

                <div className="form-group">
                  <label>Ticket Types *</label>
                  <div className="ticket-types-container">
                    {ticketFields.map((field, index) => (
                      <div key={field.id} className="ticket-type-row">
                        <input
                          {...register(`ticketTypes.${index}.name`, { required: 'Name required' })}
                          placeholder="Ticket name (e.g., Adult)"
                          className="ticket-input"
                        />
                        <input
                          type="number"
                          {...register(`ticketTypes.${index}.price`, {
                            required: 'Price required',
                            min: { value: 0, message: 'Price must be positive' }
                          })}
                          placeholder="Price"
                          className="ticket-input"
                        />
                        <input
                          type="number"
                          {...register(`ticketTypes.${index}.availableQuantity`, {
                            required: 'Quantity required',
                            min: { value: 0, message: 'Quantity must be positive' }
                          })}
                          placeholder="Available"
                          className="ticket-input"
                        />
                        {ticketFields.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTicket(index)}
                            className="remove-ticket-btn"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => appendTicket({ name: '', price: '', availableQuantity: '' })}
                      className="add-ticket-btn"
                    >
                      + Add Ticket Type
                    </button>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="submit-btn">
                    {editingAttraction ? '💾 Update Attraction' : '✅ Create Attraction'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        <div className="attractions-grid">
          {attractions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎫</div>
              <h3>No Attractions Yet</h3>
              <p>Get started by adding your first attraction</p>
            </div>
          ) : (
            attractions.map((attraction) => (
              <div key={attraction._id} className="attraction-card">
                {attraction.images && attraction.images.length > 0 && (
                  <div className="card-image">
                    <img src={attraction.images[0]} alt={attraction.title} />
                    <span className={`status-badge ${attraction.isActive ? 'active' : 'inactive'}`}>
                      {attraction.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                )}
                <div className="card-content">
                  <h3>{attraction.title}</h3>
                  <p className="card-category">{attraction.category}</p>
                  <p className="card-location">📍 {attraction.location}</p>
                  {attraction.ticketTypes && attraction.ticketTypes.length > 0 && (
                    <div className="card-tickets">
                      <span className="ticket-count">{attraction.ticketTypes.length} ticket type(s)</span>
                      <span className="min-price">
                        From ₹{Math.min(...attraction.ticketTypes.map(t => t.price))}
                      </span>
                    </div>
                  )}
                </div>
                <div className="card-actions">
                  <button onClick={() => handleEdit(attraction)} className="edit-btn">
                    ✏️ Edit
                  </button>
                  <button onClick={() => handleDelete(attraction._id)} className="delete-btn">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAttractions;
