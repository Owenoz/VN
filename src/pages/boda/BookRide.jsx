import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation, Star, Shield, Phone } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import { CURRENCY_SYMBOL } from '../../config/constants';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import './BookRide.css';

const BookRide = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  
  const [step, setStep] = useState(1); // 1: Locations, 2: Select Rider, 3: Confirm
  const [formData, setFormData] = useState({
    pickupLocation: '',
    destination: '',
    notes: ''
  });
  const [availableRiders, setAvailableRiders] = useState([]);
  const [selectedRider, setSelectedRider] = useState(null);
  const [estimatedFare, setEstimatedFare] = useState(5000);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (step === 2) {
      fetchAvailableRiders();
    }
  }, [step]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fetchAvailableRiders = async () => {
    try {
      const { data, error } = await supabase
        .from('boda_riders')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            avatar_url,
            phone,
            verified
          )
        `)
        .eq('verification_status', 'approved')
        .eq('status', 'online')
        .eq('village_id', profile?.village_id)
        .order('rating', { ascending: false });

      if (error) throw error;
      setAvailableRiders(data || []);
    } catch (error) {
      console.error('Error fetching riders:', error);
      setError('Failed to load available riders');
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.pickupLocation.trim() || !formData.destination.trim()) {
        setError('Please enter both pickup and destination locations');
        return;
      }
      setError('');
      setStep(2);
    } else if (step === 2) {
      if (!selectedRider) {
        setError('Please select a rider');
        return;
      }
      setError('');
      setStep(3);
    }
  };

  const handleBack = () => {
    setError('');
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  const handleBookRide = async () => {
    setLoading(true);
    setError('');

    try {
      const { data, error } = await supabase
        .from('ride_bookings')
        .insert([
          {
            customer_id: user.id,
            rider_id: selectedRider.id,
            village_id: profile.village_id,
            pickup_location: formData.pickupLocation,
            destination: formData.destination,
            customer_notes: formData.notes || null,
            estimated_fare: estimatedFare,
            status: 'pending'
          }
        ])
        .select()
        .single();

      if (error) throw error;

      // Success - navigate to booking details or home
      alert('Ride requested successfully! The rider will respond shortly.');
      navigate('/boda');
    } catch (error) {
      console.error('Error booking ride:', error);
      setError('Failed to book ride. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUseCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            pickupLocation: `Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`
          });
        },
        (error) => {
          alert('Unable to get your location. Please enter manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  return (
    <div className="book-ride-page">
      <button className="back-btn" onClick={handleBack}>
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="book-ride-container">
        {/* Progress Steps */}
        <div className="progress-steps">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-circle">1</div>
            <span>Locations</span>
          </div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-circle">2</div>
            <span>Select Rider</span>
          </div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-circle">3</div>
            <span>Confirm</span>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {/* Step 1: Enter Locations */}
        {step === 1 && (
          <Card padding="xl" className="step-content">
            <h2 className="step-title">Where are you going?</h2>
            
            <div className="location-form">
              <div className="form-group">
                <label htmlFor="pickupLocation">
                  <MapPin size={18} />
                  Pickup Location
                </label>
                <input
                  type="text"
                  id="pickupLocation"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  placeholder="Enter pickup location"
                  required
                />
                <button
                  type="button"
                  className="use-location-btn"
                  onClick={handleUseCurrentLocation}
                >
                  <Navigation size={16} />
                  Use Current Location
                </button>
              </div>

              <div className="form-group">
                <label htmlFor="destination">
                  <MapPin size={18} />
                  Destination
                </label>
                <input
                  type="text"
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Where do you want to go?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="notes">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions or landmarks..."
                  rows={3}
                />
              </div>
            </div>

            <Button onClick={handleNext} fullWidth size="lg">
              Continue to Select Rider
            </Button>
          </Card>
        )}

        {/* Step 2: Select Rider */}
        {step === 2 && (
          <div className="step-content">
            <h2 className="step-title">Available Riders</h2>
            
            {availableRiders.length === 0 ? (
              <Card padding="xl" className="empty-state">
                <p>No riders are currently available. Please try again later.</p>
                <Button variant="outline" onClick={() => fetchAvailableRiders()}>
                  Refresh
                </Button>
              </Card>
            ) : (
              <>
                <div className="riders-list">
                  {availableRiders.map(rider => (
                    <Card
                      key={rider.id}
                      padding="lg"
                      className={`rider-option ${selectedRider?.id === rider.id ? 'selected' : ''}`}
                      onClick={() => setSelectedRider(rider)}
                    >
                      <div className="rider-header">
                        <div className="rider-avatar">
                          {rider.profile_photo_url ? (
                            <img src={rider.profile_photo_url} alt={rider.full_name} />
                          ) : (
                            <div className="avatar-placeholder">
                              {rider.full_name?.charAt(0) || 'R'}
                            </div>
                          )}
                          <div className="verified-badge">
                            <Shield size={14} />
                          </div>
                        </div>
                        <div className="rider-details">
                          <h3>{rider.full_name}</h3>
                          <div className="rider-rating">
                            <Star size={14} fill="currentColor" />
                            <span>{rider.rating?.toFixed(1) || '5.0'}</span>
                            <span className="rides-count">
                              ({rider.total_rides || 0} rides)
                            </span>
                          </div>
                          <div className="rider-motorcycle">
                            {rider.motorcycle_make} • {rider.motorcycle_color}
                          </div>
                        </div>
                      </div>
                      {rider.profiles?.phone && (
                        <div className="rider-contact">
                          <Phone size={14} />
                          <span>{rider.profiles.phone}</span>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
                
                <Button 
                  onClick={handleNext} 
                  fullWidth 
                  size="lg"
                  disabled={!selectedRider}
                >
                  Continue to Confirm
                </Button>
              </>
            )}
          </div>
        )}

        {/* Step 3: Confirm Booking */}
        {step === 3 && selectedRider && (
          <div className="step-content">
            <h2 className="step-title">Confirm Your Ride</h2>
            
            <Card padding="lg" className="confirmation-card">
              <div className="confirmation-section">
                <h3>Route</h3>
                <div className="route-display">
                  <div className="route-point">
                    <MapPin size={16} />
                    <span>{formData.pickupLocation}</span>
                  </div>
                  <div className="route-arrow">→</div>
                  <div className="route-point">
                    <MapPin size={16} />
                    <span>{formData.destination}</span>
                  </div>
                </div>
              </div>

              <div className="confirmation-section">
                <h3>Rider</h3>
                <div className="rider-summary">
                  <div className="rider-avatar">
                    {selectedRider.profile_photo_url ? (
                      <img src={selectedRider.profile_photo_url} alt={selectedRider.full_name} />
                    ) : (
                      <div className="avatar-placeholder">
                        {selectedRider.full_name?.charAt(0) || 'R'}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="rider-name">{selectedRider.full_name}</div>
                    <div className="rider-rating">
                      <Star size={14} fill="currentColor" />
                      {selectedRider.rating?.toFixed(1) || '5.0'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="confirmation-section">
                <h3>Estimated Fare</h3>
                <div className="fare-display">
                  {CURRENCY_SYMBOL} {estimatedFare.toLocaleString()}
                </div>
                <p className="fare-note">
                  *Fare may vary. Please agree with the rider before starting the journey.
                </p>
              </div>

              {formData.notes && (
                <div className="confirmation-section">
                  <h3>Notes</h3>
                  <p>{formData.notes}</p>
                </div>
              )}
            </Card>

            <div className="confirmation-actions">
              <Button
                variant="outline"
                onClick={handleBack}
                fullWidth
                disabled={loading}
              >
                Go Back
              </Button>
              <Button
                onClick={handleBookRide}
                fullWidth
                size="lg"
                loading={loading}
              >
                Confirm & Request Ride
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookRide;
