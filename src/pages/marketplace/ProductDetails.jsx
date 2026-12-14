import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Tag, Heart, Share2, Flag, 
  MessageCircle, Phone, Edit, Trash2 
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import { CURRENCY_SYMBOL } from '../../config/constants';
import { formatTimeAgo } from '../../utils/dateUtils';
import Button from '../../components/common/Button';
import ImageGallery from '../../components/marketplace/ImageGallery';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('marketplace_products')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            username,
            avatar_url,
            phone,
            verified
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;

      setProduct(data);

      // Increment view count
      await supabase
        .from('marketplace_products')
        .update({ views_count: (data.views_count || 0) + 1 })
        .eq('id', id);

    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-UG').format(price);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this listing?')) return;

    try {
      const { error } = await supabase
        .from('marketplace_products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      navigate('/marketplace');
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: `Check out this product: ${product.title}`,
          url: window.location.href
        });
      } catch (error) {
        // User cancelled or share failed
      }
    } else {
      // Fallback: copy link
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const isOwner = user?.id === product?.user_id;

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="loading-state">Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="error-state">
          <h2>Product not found</h2>
          <Link to="/marketplace">
            <Button>Back to Marketplace</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="product-details-container">
        <div className="product-gallery-section">
          <ImageGallery images={product.images || []} title={product.title} />
        </div>

        <div className="product-info-section">
          <div className="product-header">
            <div>
              <h1 className="product-title">{product.title}</h1>
              <div className="product-meta">
                <span>{formatTimeAgo(product.created_at)}</span>
                <span>•</span>
                <span>{product.views_count || 0} views</span>
              </div>
            </div>
            <div className="product-actions">
              <button
                className="action-icon-btn"
                onClick={() => setIsFavorite(!isFavorite)}
                aria-label="Add to favorites"
              >
                <Heart fill={isFavorite ? 'currentColor' : 'none'} size={24} />
              </button>
              <button
                className="action-icon-btn"
                onClick={handleShare}
                aria-label="Share"
              >
                <Share2 size={24} />
              </button>
            </div>
          </div>

          <div className="product-price-section">
            <div className="price-label">Price</div>
            <div className="price-value">
              {CURRENCY_SYMBOL} {formatPrice(product.price)}
            </div>
          </div>

          <div className="product-details-grid">
            {product.category && (
              <div className="detail-item">
                <Tag size={18} />
                <div>
                  <div className="detail-label">Category</div>
                  <div className="detail-value">{product.category}</div>
                </div>
              </div>
            )}

            {product.condition && (
              <div className="detail-item">
                <div className="condition-badge">{product.condition}</div>
              </div>
            )}

            {product.location && (
              <div className="detail-item">
                <MapPin size={18} />
                <div>
                  <div className="detail-label">Location</div>
                  <div className="detail-value">{product.location}</div>
                </div>
              </div>
            )}
          </div>

          {product.description && (
            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
          )}

          <div className="seller-section">
            <h3>Seller Information</h3>
            <Link to={`/profile/${product.profiles?.id}`} className="seller-card">
              <div className="seller-avatar">
                {product.profiles?.avatar_url ? (
                  <img src={product.profiles.avatar_url} alt={product.profiles.full_name} />
                ) : (
                  <div className="avatar-placeholder">
                    {product.profiles?.full_name?.charAt(0) || 'U'}
                  </div>
                )}
              </div>
              <div className="seller-info">
                <div className="seller-name">
                  {product.profiles?.full_name || 'Unknown Seller'}
                  {product.profiles?.verified && (
                    <span className="verified-badge">✓</span>
                  )}
                </div>
                {product.profiles?.username && (
                  <div className="seller-username">@{product.profiles.username}</div>
                )}
              </div>
            </Link>

            {isOwner ? (
              <div className="owner-actions">
                <Link to={`/marketplace/edit/${product.id}`}>
                  <Button variant="outline" icon={<Edit size={18} />} fullWidth>
                    Edit Listing
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  icon={<Trash2 size={18} />}
                  onClick={handleDelete}
                  fullWidth
                >
                  Delete Listing
                </Button>
              </div>
            ) : (
              <div className="contact-actions">
                <Button icon={<MessageCircle size={18} />} fullWidth>
                  Send Message
                </Button>
                {product.profiles?.phone && (
                  <Button
                    variant="outline"
                    icon={<Phone size={18} />}
                    fullWidth
                    onClick={() => window.open(`tel:${product.profiles.phone}`)}
                  >
                    Call Seller
                  </Button>
                )}
              </div>
            )}

            {!isOwner && (
              <button className="report-btn">
                <Flag size={16} />
                Report this listing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
