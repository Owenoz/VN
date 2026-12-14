import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Users, Phone, Mail, Clock, DollarSign, TrendingUp, Shield, ChevronRight } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Sacco.css';

function Sacco() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [saccos, setSaccos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All SACCOs', icon: Users },
    { id: 'savings', label: 'Savings', icon: DollarSign },
    { id: 'loans', label: 'Loans', icon: TrendingUp },
    { id: 'investments', label: 'Investments', icon: Shield }
  ];

  useEffect(() => {
    fetchSaccos();
  }, []);

  const fetchSaccos = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('saccos')
        .select('*')
        .eq('status', 'active')
        .order('members_count', { ascending: false });

      if (error) throw error;
      setSaccos(data || []);
    } catch (error) {
      console.error('Error fetching SACCOs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSaccos = saccos.filter(sacco => {
    const matchesSearch = sacco.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sacco.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || sacco.services?.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="sacco-page">
      {/* Hero Section */}
      <section className="sacco-hero">
        <div className="hero-content">
          <h1>SACCO Directory</h1>
          <p>Discover savings and credit cooperative societies in your community</p>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <Users className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{saccos.length}</div>
              <div className="stat-label">Active SACCOs</div>
            </div>
          </div>
          <div className="stat-item">
            <DollarSign className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{saccos.reduce((sum, s) => sum + (s.members_count || 0), 0)}</div>
              <div className="stat-label">Total Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="sacco-filters">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search SACCOs..."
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

      {/* SACCOs Grid */}
      <section className="saccos-grid">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading SACCOs...</p>
          </div>
        ) : filteredSaccos.length === 0 ? (
          <div className="empty-state">
            <Users size={64} />
            <h3>No SACCOs Found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredSaccos.map(sacco => (
            <Card key={sacco.id} className="sacco-card">
              <div className="sacco-header">
                <div className="sacco-avatar">
                  {sacco.logo_url ? (
                    <img src={sacco.logo_url} alt={sacco.name} />
                  ) : (
                    <Users size={32} />
                  )}
                </div>
                <div className="sacco-title">
                  <h3>{sacco.name}</h3>
                  <div className="sacco-location">
                    <MapPin size={14} />
                    <span>{sacco.location}</span>
                  </div>
                </div>
                {sacco.verified && (
                  <div className="verified-badge" title="Verified SACCO">
                    <Shield size={18} />
                  </div>
                )}
              </div>

              <p className="sacco-description">{sacco.description}</p>

              <div className="sacco-services">
                {sacco.services?.map(service => (
                  <span key={service} className="service-tag">{service}</span>
                ))}
              </div>

              <div className="sacco-info">
                <div className="info-item">
                  <Users size={16} />
                  <span>{sacco.members_count} members</span>
                </div>
                <div className="info-item">
                  <DollarSign size={16} />
                  <span>Min. {sacco.min_savings?.toLocaleString()} UGX</span>
                </div>
              </div>

              {sacco.meeting_schedule && (
                <div className="meeting-info">
                  <Clock size={16} />
                  <span>{sacco.meeting_schedule}</span>
                </div>
              )}

              <div className="sacco-contact">
                {sacco.contact_phone && (
                  <a href={`tel:${sacco.contact_phone}`} className="contact-btn">
                    <Phone size={16} />
                    <span>Call</span>
                  </a>
                )}
                {sacco.contact_email && (
                  <a href={`mailto:${sacco.contact_email}`} className="contact-btn">
                    <Mail size={16} />
                    <span>Email</span>
                  </a>
                )}
              </div>

              <Button
                variant="outline"
                fullWidth
                onClick={() => navigate(`/sacco/${sacco.id}`)}
                className="view-details-btn"
              >
                View Details
                <ChevronRight size={18} />
              </Button>
            </Card>
          ))
        )}
      </section>

      {/* CTA Section */}
      <section className="sacco-cta">
        <Card className="cta-card">
          <h2>Register Your SACCO</h2>
          <p>Are you a SACCO administrator? List your organization and reach more members in the community.</p>
          <Button onClick={() => navigate('/sacco/register')}>
            Register SACCO
          </Button>
        </Card>
      </section>
    </div>
  );
}

export default Sacco;
