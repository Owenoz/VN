import { Link } from 'react-router-dom';
import { Bike, Shield, Clock, Star, MapPin, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import './BodaHome.css';

const BodaHome = () => {
  const { user, profile, hasRole } = useAuth();
  const [verifiedRiders, setVerifiedRiders] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const isRider = hasRole('boda_rider');

  useEffect(() => {
    fetchData();
  }, [profile]);

  const fetchData = async () => {
    try {
      // Fetch verified riders
      const { data: riders } = await supabase
        .from('boda_riders')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            avatar_url,
            verified
          )
        `)
        .eq('verification_status', 'approved')
        .eq('village_id', profile?.village_id)
        .limit(6);

      setVerifiedRiders(riders || []);

      // Fetch recent bookings for user
      if (user) {
        const { data: bookings } = await supabase
          .from('ride_bookings')
          .select(`
            *,
            rider:rider_id (
              full_name,
              profile_photo_url
            )
          `)
          .eq('customer_id', user.id)
          .order('created_at', { ascending: false })
          .limit(3);

        setRecentBookings(bookings || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Verified Riders',
      description: 'All riders are verified by village administration'
    },
    {
      icon: Star,
      title: 'Rated Service',
      description: 'Rate your experience and help others choose'
    },
    {
      icon: Clock,
      title: 'Quick Response',
      description: 'Get responses from available riders instantly'
    },
    {
      icon: MapPin,
      title: 'Local Service',
      description: 'Supporting riders from your community'
    }
  ];

  return (
    <div className="boda-home-page">
      {/* Hero Section */}
      <div className="boda-hero">
        <div className="hero-content">
          <div className="hero-icon">
            <Bike size={48} />
          </div>
          <h1 className="hero-title">Book a Safe Ride</h1>
          <p className="hero-subtitle">
            Request rides from verified boda boda riders in {profile?.village || 'your village'}
          </p>
          <div className="hero-actions">
            {isRider ? (
              <Link to="/boda/rider-dashboard">
                <Button size="lg" icon={<Bike size={20} />}>
                  Go to Rider Dashboard
                </Button>
              </Link>
            ) : (
              <Link to="/boda/book">
                <Button size="lg" icon={<Bike size={20} />}>
                  Book a Ride Now
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="features-section">
        <h2 className="section-title">Why Choose Village Connect Rides</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Card key={index} padding="lg" className="feature-card">
              <div className="feature-icon">
                <feature.icon size={32} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Verified Riders */}
      {verifiedRiders.length > 0 && (
        <div className="riders-section">
          <div className="section-header">
            <h2 className="section-title">Verified Riders</h2>
            <Link to="/boda/riders" className="view-all-link">
              View All
            </Link>
          </div>
          <div className="riders-grid">
            {verifiedRiders.map(rider => (
              <Card key={rider.id} padding="md" className="rider-card">
                <div className="rider-avatar">
                  {rider.profile_photo_url ? (
                    <img src={rider.profile_photo_url} alt={rider.full_name} />
                  ) : (
                    <div className="avatar-placeholder">
                      {rider.full_name?.charAt(0) || 'R'}
                    </div>
                  )}
                  <div className="verified-badge">
                    <Shield size={16} />
                  </div>
                </div>
                <div className="rider-info">
                  <h4>{rider.full_name}</h4>
                  <div className="rider-rating">
                    <Star size={14} fill="currentColor" />
                    <span>{rider.rating?.toFixed(1) || '5.0'}</span>
                    <span className="rides-count">
                      ({rider.total_rides || 0} rides)
                    </span>
                  </div>
                  <div className="rider-status online">
                    {rider.status === 'online' ? 'Available' : 'Offline'}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Recent Bookings */}
      {recentBookings.length > 0 && (
        <div className="bookings-section">
          <h2 className="section-title">Recent Bookings</h2>
          <div className="bookings-list">
            {recentBookings.map(booking => (
              <Card key={booking.id} padding="md" className="booking-card">
                <div className="booking-status-badge" data-status={booking.status}>
                  {booking.status}
                </div>
                <div className="booking-details">
                  <div className="booking-route">
                    <div className="route-point">
                      <MapPin size={16} />
                      <span>{booking.pickup_location}</span>
                    </div>
                    <div className="route-arrow">→</div>
                    <div className="route-point">
                      <MapPin size={16} />
                      <span>{booking.destination}</span>
                    </div>
                  </div>
                  {booking.rider && (
                    <div className="booking-rider">
                      Rider: {booking.rider.full_name}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="how-it-works-section">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Enter Your Details</h3>
            <p>Provide pickup and destination locations</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Choose a Rider</h3>
            <p>See available verified riders and their ratings</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Book Your Ride</h3>
            <p>Request the ride and wait for acceptance</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Complete Journey</h3>
            <p>Enjoy your ride and rate your experience</p>
          </div>
        </div>
      </div>

      {/* Become a Rider CTA */}
      {!isRider && (
        <Card padding="xl" className="cta-card">
          <div className="cta-content">
            <h2>Want to Become a Rider?</h2>
            <p>
              Join our community of verified boda boda riders and start earning.
              Registration is simple and verification is handled by village administration.
            </p>
            <Link to="/boda/register-rider">
              <Button size="lg" variant="outline">
                Register as Rider
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Emergency Contact */}
      <Card padding="lg" className="emergency-card">
        <h3>Need Help?</h3>
        <p>For emergencies or issues during your ride, contact village administration:</p>
        <Button variant="outline" icon={<Phone size={18} />}>
          Emergency Contact
        </Button>
      </Card>
    </div>
  );
};

export default BodaHome;
