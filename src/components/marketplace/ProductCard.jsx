import { Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';
import { useState } from 'react';
import { CURRENCY_SYMBOL } from '../../config/constants';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-UG').format(price);
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  const mainImage = product.images && product.images.length > 0
    ? product.images[0]
    : '/placeholder-product.jpg';

  return (
    <Link to={`/marketplace/product/${product.id}`} className="product-card">
      <div className="product-image-container">
        <img
          src={mainImage}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
        <button
          className="favorite-btn"
          onClick={handleFavorite}
          aria-label="Add to favorites"
        >
          <Heart
            size={20}
            fill={isFavorite ? 'currentColor' : 'none'}
            className={isFavorite ? 'favorited' : ''}
          />
        </button>
        {product.condition && (
          <div className="product-badge">{product.condition}</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        
        <div className="product-price">
          {CURRENCY_SYMBOL} {formatPrice(product.price)}
        </div>

        {product.location && (
          <div className="product-location">
            <MapPin size={14} />
            <span>{product.location}</span>
          </div>
        )}

        <div className="product-seller">
          <div className="seller-avatar">
            {product.profiles?.avatar_url ? (
              <img src={product.profiles.avatar_url} alt={product.profiles.full_name} />
            ) : (
              <div className="avatar-placeholder">
                {product.profiles?.full_name?.charAt(0) || 'U'}
              </div>
            )}
          </div>
          <span className="seller-name">{product.profiles?.full_name || 'Unknown'}</span>
          {product.profiles?.verified && (
            <span className="verified-badge">✓</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
