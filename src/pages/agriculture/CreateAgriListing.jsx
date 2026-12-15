import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import './CreateAgriListing.css';

const CreateAgriListing = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Crops',
    listing_type: 'For Sale',
    price: '',
    unit: 'kg',
    quantity: '',
    location: '',
    harvest_date: '',
    organic: false,
    delivery_available: false
  });
  
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    'Crops', 'Vegetables', 'Fruits', 'Livestock', 'Poultry', 
    'Fish', 'Seeds', 'Farming Equipment', 'Agricultural Services', 'Other'
  ];

  const listingTypes = ['For Sale', 'Looking to Buy', 'For Rent', 'Service Offered'];
  const units = ['kg', 'piece', 'bag', 'acre', 'crate', 'dozen', 'head', 'other'];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...imageUrls].slice(0, 5)); // Max 5 images
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('agriculture_listings')
        .insert([{
          ...formData,
          seller_id: user.id,
          village_id: profile.village_id,
          images: images,
          price: parseFloat(formData.price),
          status: 'active'
        }])
        .select()
        .single();

      if (error) throw error;

      alert('Listing created successfully!');
      navigate('/agriculture');
    } catch (error) {
      console.error('Error creating listing:', error);
      alert('Failed to create listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-agri-listing-page">
      <div className="create-header">
        <button className="back-btn" onClick={() => navigate('/agriculture')}>
          <ArrowLeft size={24} />
        </button>
        <h1>Create Agriculture Listing</h1>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="create-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Fresh Sweet Potatoes"
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your product..."
              rows="4"
            />
          </div>

          {/* Category & Listing Type */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="listing_type">Listing Type *</label>
              <select
                id="listing_type"
                name="listing_type"
                value={formData.listing_type}
                onChange={handleInputChange}
                required
              >
                {listingTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Price & Unit */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price (UGX) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="10000"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="unit">Unit</label>
              <select
                id="unit"
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
              >
                {units.map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quantity & Location */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="quantity">Quantity Available</label>
              <input
                type="text"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="e.g., 100 kg"
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="e.g., Near Main Road"
              />
            </div>
          </div>

          {/* Harvest Date */}
          <div className="form-group">
            <label htmlFor="harvest_date">Harvest/Available Date</label>
            <input
              type="date"
              id="harvest_date"
              name="harvest_date"
              value={formData.harvest_date}
              onChange={handleInputChange}
            />
          </div>

          {/* Checkboxes */}
          <div className="form-checkboxes">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="organic"
                checked={formData.organic}
                onChange={handleInputChange}
              />
              <span>Organic/Natural Product</span>
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                name="delivery_available"
                checked={formData.delivery_available}
                onChange={handleInputChange}
              />
              <span>Delivery Available</span>
            </label>
          </div>

          {/* Images */}
          <div className="form-group">
            <label>Images (up to 5)</label>
            <div className="image-upload-section">
              {images.length < 5 && (
                <label className="image-upload-btn">
                  <Upload size={24} />
                  <span>Add Photos</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}

              <div className="image-preview-grid">
                {images.map((img, index) => (
                  <div key={index} className="image-preview">
                    <img src={img} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image-btn"
                      onClick={() => removeImage(index)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/agriculture')}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" loading={loading}>
              Create Listing
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreateAgriListing;
