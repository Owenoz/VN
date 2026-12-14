import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sprout, MapPin, DollarSign, Package, Calendar, TrendingUp, Truck, Wheat, Apple, ChevronRight } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import { formatTimeAgo } from '../utils/dateUtils';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Agriculture.css';

function Agriculture() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const listingTypes = [
    { id: 'all', label: 'All Listings' },
    { id: 'produce', label: 'Produce' },
    { id: 'livestock', label: 'Livestock' },
    { id: 'equipment', label: 'Equipment' },
    { id: 'services', label: 'Services' }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: Sprout },
    { id: 'crops', label: 'Crops', icon: Wheat },
    { id: 'fruits', label: 'Fruits', icon: Apple },
    { id: 'vegetables', label: 'Vegetables', icon: Sprout },
    { id: 'animals', label: 'Animals', icon: Package },
    { id: 'tools', label: 'Tools', icon: TrendingUp },
    { id: 'transport', label: 'Transport', icon: Truck }
  ];

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('agriculture_listings')
        .select(`
          *,
          seller:profiles(full_name, avatar_url, phone)
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setListings(data || []);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.category?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || listing.listing_type === selectedType;
    const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="agriculture-page">
      {/* Hero Section */}
      <section className="agriculture-hero">
        <div className="hero-content">
          <h1>Agriculture Marketplace</h1>
          <p>Buy and sell agricultural products, livestock, and equipment</p>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <Sprout className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{listings.filter(l => l.listing_type === 'produce').length}</div>
              <div className="stat-label">Produce</div>
            </div>
          </div>
          <div className="stat-item">
            <Package className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{listings.filter(l => l.listing_type === 'livestock').length}</div>
              <div className="stat-label">Livestock</div>
            </div>
          </div>
          <div className="stat-item">
            <TrendingUp className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{listings.filter(l => l.listing_type === 'equipment').length}</div>
              <div className="stat-label">Equipment</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="agriculture-filters">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search agricultural products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="type-filters">
          {listingTypes.map(type => (
            <button
              key={type.id}
              className={`type-btn ${selectedType === type.id ? 'active' : ''}`}
              onClick={() => setSelectedType(type.id)}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="category-filters">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <Icon size={18} />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Listings Grid */}
      <section className="listings-grid">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading listings...</p>
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="empty-state">
            <Sprout size={64} />
            <h3>No Listings Found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredListings.map(listing => (
            <Card key={listing.id} className="listing-card">
              {listing.images && listing.images[0] && (
                <div className="listing-image">
                  <img src={listing.images[0]} alt={listing.title} />
                  <div className="listing-type-badge">{listing.listing_type}</div>
                </div>
              )}

              <div className="listing-content">
                <h3>{listing.title}</h3>
                
                <div className="listing-price">
                  <DollarSign size={18} />
                  <span className="price">{listing.price.toLocaleString()} UGX</span>
                  {listing.unit && <span className="unit">/ {listing.unit}</span>}
                </div>

                <p className="listing-description">{listing.description}</p>

                <div className="listing-details">
                  {listing.quantity && (
                    <div className="detail-item">
                      <Package size={14} />
                      <span>{listing.quantity} {listing.unit || 'units'} available</span>
                    </div>
                  )}
                  <div className="detail-item">
                    <MapPin size={14} />
                    <span>{listing.location}</span>
                  </div>
                  <div className="detail-item">
                    <Calendar size={14} />
                    <span>{formatTimeAgo(listing.created_at)}</span>
                  </div>
                </div>

                {listing.delivery_available && (
                  <div className="delivery-badge">
                    <Truck size={14} />
                    <span>Delivery Available</span>
                  </div>
                )}

                <div className="listing-seller">
                  {listing.seller?.avatar_url ? (
                    <img src={listing.seller.avatar_url} alt={listing.seller.full_name} className="seller-avatar" />
                  ) : (
                    <div className="seller-avatar-placeholder">
                      {listing.seller?.full_name?.charAt(0) || 'U'}
                    </div>
                  )}
                  <div className="seller-info">
                    <div className="seller-name">{listing.seller?.full_name}</div>
                    {listing.seller?.phone && (
                      <a href={`tel:${listing.seller.phone}`} className="seller-phone">
                        {listing.seller.phone}
                      </a>
                    )}
                  </div>
                </div>

                <div className="listing-actions">
                  <Button
                    variant="primary"
                    onClick={() => window.location.href = `tel:${listing.seller?.phone}`}
                    disabled={!listing.seller?.phone}
                  >
                    Contact Seller
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate(`/agriculture/${listing.id}`)}
                  >
                    View Details
                    <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </section>

      {/* CTA Section */}
      <section className="agriculture-cta">
        <Card className="cta-card">
          <Sprout size={48} />
          <h2>Sell Your Products</h2>
          <p>List your agricultural products, livestock, or equipment and reach buyers in your community.</p>
          <Button onClick={() => navigate('/agriculture/create')}>
            Create Listing
          </Button>
        </Card>
      </section>
    </div>
  );
}

export default Agriculture;
