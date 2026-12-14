import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Power, Bell, MapPin, Clock, Star, DollarSign, 
  TrendingUp, Calendar, Check, X 
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import { CURRENCY_SYMBOL } from '../../config/constants';
import { formatTimeAgo } from '../../utils/dateUtils';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import './RiderDashboard.css';

const RiderDashboard = () => {
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();
  const [riderData, setRiderData] = useState(null);
  const [isOnline, setIsOnline] = useState(false);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [activeBookings, setActiveBookings] = useState([]);
  const [stats, setStats] = useState({
    totalRides: 0,
    totalEarnings: 0,
    rating: 0,
    completedToday: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasRole('boda_rider')) {
      navigate('/boda');
      return;
    }
    fetchRiderData();
  }, [user]);

  const fetchRiderData = async () => {
    try {
      // Fetch rider profile
      const { data: rider, error: riderError } = await supabase
        .from('boda_riders')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (riderError) throw riderError;
      
      setRiderData(rider);
      setIsOnline(rider.status === 'online');

      // Fetch statistics
      setStats({
        totalRides: rider.total_rides || 0,
        totalEarnings: rider.total_earnings || 0,
        rating: rider.rating || 0,
        completedToday: 0 // Calculate from bookings
      });

      // Fetch pending bookings
      const { data: pending } = await supabase
        .from('ride_bookings')
        .select(`
          *,
          customer:customer_id (
            id,
            full_name,
            avatar_url,
            phone
          )
        `)
        .eq('rider_id', rider.id)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      setPendingBookings(pending || []);

      // Fetch active bookings
      const { data: active } = await supabase
        .from('ride_bookings')
        .select(`
          *,
          customer:customer_id (
            id,
            full_name,
            avatar_url,
            phone
          )
        `)
        .eq('rider_id', rider.id)
        .in('status', ['accepted', 'rider_arriving', 'in_progress'])
        .order('created_at', { ascending: false });

      setActiveBookings(active || []);

    } catch (error) {
      console.error('Error fetching rider data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleOnlineStatus = async () => {
    try {
      const newStatus = isOnline ? 'offline' : 'online';
      
      const { error } = await supabase
        .from('boda_riders')
        .update({ status: newStatus })
        .eq('user_id', user.id);

      if (error) throw error;

      setIsOnline(!isOnline);
    } catch (error) {
      console.error('Error toggling status:', error);
      alert('Failed to update status');
    }
  };

  const handleAcceptBooking = async (bookingId) => {
    try {
      const { error } = await supabase
        .from('ride_bookings')
        .update({ 
          status: 'accepted',
          accepted_at: new Date().toISOString()
        })
        .eq('id', bookingId);

      if (error) throw error;

      // Refresh bookings
      fetchRiderData();
    } catch (error) {
      console.error('Error accepting booking:', error);
      alert('Failed to accept booking');
    }
  };

  const handleRejectBooking = async (bookingId) => {
    try {
      const { error } = await supabase
        .from('ride_bookings')
        .update({ status: 'rejected' })
        .eq('id', bookingId);

      if (error) throw error;

      // Refresh bookings
      fetchRiderData();
    } catch (error) {
      console.error('Error rejecting booking:', error);
      alert('Failed to reject booking');
    }
  };

  const handleCompleteRide = async (bookingId) => {
    if (!confirm('Mark this ride as completed?')) return;

    try {
      const { error } = await supabase
        .from('ride_bookings')
        .update({ 
          status: 'completed',
          completed_at: new Date().toISOString()
        })
        .eq('id', bookingId);

      if (error) throw error;

      // Refresh bookings
      fetchRiderData();
    } catch (error) {
      console.error('Error completing ride:', error);
      alert('Failed to complete ride');
    }
  };

  if (loading) {
    return (
      <div className="rider-dashboard-page">
        <div className="loading-state">Loading dashboard...</div>
      </div>
    );
  }

  if (!riderData) {
    return (
      <div className="rider-dashboard-page">
        <Card padding="xl" className="error-state">
          <h2>Rider Profile Not Found</h2>
          <p>Please register as a rider first.</p>
          <Button onClick={() => navigate('/boda/register-rider')}>
            Register as Rider
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="rider-dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Rider Dashboard</h1>
          <p>Manage your rides and availability</p>
        </div>
        <div className="online-toggle">
          <span className={`status-indicator ${isOnline ? 'online' : 'offline'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
          <button
            className={`toggle-btn ${isOnline ? 'active' : ''}`}
            onClick={toggleOnlineStatus}
          >
            <Power size={20} />
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <Card padding="lg" className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(33, 150, 243, 0.1)', color: '#2196F3' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Total Rides</div>
            <div className="stat-value">{stats.totalRides}</div>
          </div>
        </Card>

        <Card padding="lg" className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(76, 175, 80, 0.1)', color: '#4CAF50' }}>
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Total Earnings</div>
            <div className="stat-value">
              {CURRENCY_SYMBOL} {stats.totalEarnings.toLocaleString()}
            </div>
          </div>
        </Card>

        <Card padding="lg" className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(255, 160, 0, 0.1)', color: '#FFA000' }}>
            <Star size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Rating</div>
            <div className="stat-value">{stats.rating.toFixed(1)}</div>
          </div>
        </Card>

        <Card padding="lg" className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(156, 39, 176, 0.1)', color: '#9C27B0' }}>
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Today</div>
            <div className="stat-value">{stats.completedToday} rides</div>
          </div>
        </Card>
      </div>

      {/* Pending Requests */}
      {pendingBookings.length > 0 && (
        <div className="bookings-section">
          <div className="section-header">
            <h2>
              <Bell size={20} />
              Ride Requests ({pendingBookings.length})
            </h2>
          </div>
          <div className="bookings-list">
            {pendingBookings.map(booking => (
              <Card key={booking.id} padding="lg" className="booking-card">
                <div className="booking-header">
                  <div className="customer-info">
                    <div className="customer-avatar">
                      {booking.customer?.avatar_url ? (
                        <img src={booking.customer.avatar_url} alt={booking.customer.full_name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {booking.customer?.full_name?.charAt(0) || 'C'}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="customer-name">{booking.customer?.full_name}</div>
                      <div className="booking-time">
                        <Clock size={14} />
                        {formatTimeAgo(booking.created_at)}
                      </div>
                    </div>
                  </div>
                  <div className="estimated-fare">
                    {CURRENCY_SYMBOL} {booking.estimated_fare?.toLocaleString()}
                  </div>
                </div>

                <div className="booking-route">
                  <div className="route-point">
                    <MapPin size={16} className="pickup-icon" />
                    <span>{booking.pickup_location}</span>
                  </div>
                  <div className="route-arrow">→</div>
                  <div className="route-point">
                    <MapPin size={16} className="destination-icon" />
                    <span>{booking.destination}</span>
                  </div>
                </div>

                {booking.customer_notes && (
                  <div className="booking-notes">
                    <strong>Notes:</strong> {booking.customer_notes}
                  </div>
                )}

                <div className="booking-actions">
                  <Button
                    variant="danger"
                    icon={<X size={18} />}
                    onClick={() => handleRejectBooking(booking.id)}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="success"
                    icon={<Check size={18} />}
                    onClick={() => handleAcceptBooking(booking.id)}
                  >
                    Accept Ride
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Active Rides */}
      {activeBookings.length > 0 && (
        <div className="bookings-section">
          <div className="section-header">
            <h2>Active Rides ({activeBookings.length})</h2>
          </div>
          <div className="bookings-list">
            {activeBookings.map(booking => (
              <Card key={booking.id} padding="lg" className="booking-card active">
                <div className="booking-status-badge" data-status={booking.status}>
                  {booking.status.replace('_', ' ')}
                </div>
                
                <div className="booking-header">
                  <div className="customer-info">
                    <div className="customer-avatar">
                      {booking.customer?.avatar_url ? (
                        <img src={booking.customer.avatar_url} alt={booking.customer.full_name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {booking.customer?.full_name?.charAt(0) || 'C'}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="customer-name">{booking.customer?.full_name}</div>
                      {booking.customer?.phone && (
                        <a href={`tel:${booking.customer.phone}`} className="customer-phone">
                          📞 {booking.customer.phone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="booking-route">
                  <div className="route-point">
                    <MapPin size={16} className="pickup-icon" />
                    <span>{booking.pickup_location}</span>
                  </div>
                  <div className="route-arrow">→</div>
                  <div className="route-point">
                    <MapPin size={16} className="destination-icon" />
                    <span>{booking.destination}</span>
                  </div>
                </div>

                <Button
                  variant="success"
                  fullWidth
                  onClick={() => handleCompleteRide(booking.id)}
                >
                  Complete Ride
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {pendingBookings.length === 0 && activeBookings.length === 0 && (
        <Card padding="xl" className="empty-state">
          <Bell size={48} />
          <h3>No Active Requests</h3>
          <p>
            {isOnline 
              ? 'You are online and ready to receive ride requests'
              : 'Go online to start receiving ride requests'}
          </p>
        </Card>
      )}
    </div>
  );
};

export default RiderDashboard;
