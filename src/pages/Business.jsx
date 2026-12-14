import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Phone, Clock, Star, Store, Briefcase, Coffee, Wrench, Heart, Scissors, ShoppingBag, ChevronRight } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Business.css';

function Business() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: Store },
    { id: 'retail', label: 'Retail', icon: ShoppingBag },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'food', label: 'Food & Drink', icon: Coffee },
    { id: 'repair', label: 'Repairs', icon: Wrench },
    { id: 'health', label: 'Health', icon: Heart },
    { id: 'beauty', label: 'Beauty', icon: Scissors }
  ];

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const fetchBusinesses = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('status', 'active')
        .order('rating', { ascending: false });

      if (error) throw error;
      setBusinesses(data || []);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.category?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        fill={index < Math.floor(rating) ? 'currentColor' : 'none'}
        className={index < Math.floor(rating) ? 'filled' : ''}
      />
    ));
  };

  return (
    <div className="business-page">
      {/* Hero Section */}
      <section className="business-hero">
        <div className="hero-content">
          <h1>Business Directory</h1>
          <p>Discover local businesses and services in your community</p>
        </div>
        <div className="hero-stat">
          <Store size={32} />
          <div className="stat-info">
            <div className="stat-value">{businesses.length}</div>
            <div className="stat-label">Local Businesses</div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="business-filters">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search businesses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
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

      {/* Businesses Grid */}
      <section className="businesses-grid">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading businesses...</p>
          </div>
        ) : filteredBusinesses.length === 0 ? (
          <div className="empty-state">
            <Store size={64} />
            <h3>No Businesses Found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredBusinesses.map(business => (
            <Card key={business.id} className="business-card">
              {business.image_url && (
                <div className="business-image">
                  <img src={business.image_url} alt={business.name} />
                  <div className="business-category-badge">{business.category}</div>
                </div>
              )}

              <div className="business-content">
                <div className="business-header">
                  <h3>{business.name}</h3>
                  {business.rating > 0 && (
                    <div className="rating">
                      <div className="stars">{renderStars(business.rating)}</div>
                      <span className="rating-value">{business.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                <p className="business-description">{business.description}</p>

                <div className="business-info">
                  <div className="info-item">
                    <MapPin size={16} />
                    <span>{business.location}</span>
                  </div>
                  {business.phone && (
                    <div className="info-item">
                      <Phone size={16} />
                      <a href={`tel:${business.phone}`}>{business.phone}</a>
                    </div>
                  )}
                  {business.operating_hours && (
                    <div className="info-item">
                      <Clock size={16} />
                      <span>{business.operating_hours}</span>
                    </div>
                  )}
                </div>

                {business.services && business.services.length > 0 && (
                  <div className="business-services">
                    {business.services.slice(0, 3).map((service, idx) => (
                      <span key={idx} className="service-tag">{service}</span>
                    ))}
                    {business.services.length > 3 && (
                      <span className="service-tag more">+{business.services.length - 3} more</span>
                    )}
                  </div>
                )}

                <div className="business-actions">
                  {business.phone && (
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => window.location.href = `tel:${business.phone}`}
                    >
                      <Phone size={16} />
                      Call
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="small"
                    onClick={() => navigate(`/business/${business.id}`)}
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
      <section className="business-cta">
        <Card className="cta-card">
          <Store size={48} />
          <h2>List Your Business</h2>
          <p>Reach more customers by listing your business in our directory</p>
          <Button onClick={() => navigate('/business/register')}>
            Register Business
          </Button>
        </Card>
      </section>
    </div>
  );
}

export default Business;
