import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, uploadFile, STORAGE_BUCKETS } from '../../config/supabase';
import { MARKETPLACE_CATEGORIES, PRODUCT_CONDITIONS } from '../../config/constants';
import Button from '../../components/common/Button';
import './CreateListing.css';

const CreateListing = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: '',
    location: profile?.village || ''
  });
  
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    
    if (images.length + files.length > 5) {
      setError('You can upload a maximum of 5 images');
      return;
    }

    setImages([...images, ...files]);
    
    // Create previews
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const uploadImages = async () => {
    const uploadedUrls = [];
    
    for (const image of images) {
      const fileName = `${user.id}_${Date.now()}_${Math.random().toString(36).substring(7)}.jpg`;
      const { data, error } = await uploadFile(STORAGE_BUCKETS.MARKETPLACE, fileName, image);
      
      if (error) {
        throw new Error('Failed to upload image');
      }
      
      const { data: { publicUrl } } = supabase.storage
        .from(STORAGE_BUCKETS.MARKETPLACE)
        .getPublicUrl(fileName);
      
      uploadedUrls.push(publicUrl);
    }
    
    return uploadedUrls;
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Please enter a product title');
      return false;
    }
    if (!formData.price || formData.price <= 0) {
      setError('Please enter a valid price');
      return false;
    }
    if (!formData.category) {
      setError('Please select a category');
      return false;
    }
    if (images.length === 0) {
      setError('Please add at least one image');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setLoading(true);
    setUploading(true);

    try {
      // Upload images
      const imageUrls = await uploadImages();
      
      setUploading(false);

      // Create product listing
      const { data, error } = await supabase
        .from('marketplace_products')
        .insert([
          {
            user_id: user.id,
            village_id: profile.village_id,
            title: formData.title.trim(),
            description: formData.description.trim() || null,
            price: parseFloat(formData.price),
            category: formData.category,
            condition: formData.condition || null,
            location: formData.location.trim() || null,
            images: imageUrls,
            status: 'active'
          }
        ])
        .select()
        .single();

      if (error) throw error;

      navigate(`/marketplace/product/${data.id}`);
    } catch (error) {
      console.error('Error creating listing:', error);
      setError(error.message || 'Failed to create listing. Please try again.');
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <div className="create-listing-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="create-listing-container">
        <div className="page-header">
          <h1>Create Listing</h1>
          <p>List your item for sale in the marketplace</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="listing-form">
          {/* Images Section */}
          <div className="form-section">
            <h3 className="section-title">Photos</h3>
            <p className="section-description">Add up to 5 photos of your product</p>
            
            <div className="image-upload-area">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="image-preview">
                  <img src={preview} alt={`Preview ${index + 1}`} />
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() => removeImage(index)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              
              {images.length < 5 && (
                <label className="image-upload-btn">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageSelect}
                    style={{ display: 'none' }}
                  />
                  <ImageIcon size={32} />
                  <span>Add Photos</span>
                </label>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="form-section">
            <h3 className="section-title">Product Details</h3>
            
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Samsung Galaxy S21"
                required
                maxLength={100}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product..."
                rows={5}
                maxLength={1000}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price (UGX) *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  step="1000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  {MARKETPLACE_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="condition">Condition</label>
                <select
                  id="condition"
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                >
                  <option value="">Select condition</option>
                  {PRODUCT_CONDITIONS.map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Your location"
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={loading}
              disabled={images.length === 0}
            >
              {uploading ? 'Uploading images...' : loading ? 'Creating...' : 'Publish Listing'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateListing;
