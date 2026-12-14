import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, AlertTriangle, Send, Users, Bell, 
  CheckCircle, Clock, Zap 
} from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { formatTimeAgo } from '../../utils/dateUtils';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import './EmergencyAlert.css';

function EmergencyAlert() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    severity: 'medium',
    target: 'all'
  });

  const severityOptions = [
    { value: 'low', label: 'Low', color: '#FFC107', icon: Bell },
    { value: 'medium', label: 'Medium', color: '#FF9800', icon: AlertTriangle },
    { value: 'high', label: 'High', color: '#F44336', icon: Zap }
  ];

  const targetOptions = [
    { value: 'all', label: 'All Users', icon: Users },
    { value: 'village', label: 'My Village Only', icon: Users }
  ];

  useEffect(() => {
    if (profile && profile.role !== 'admin' && profile.role !== 'moderator') {
      navigate('/');
      return;
    }

    if (user) {
      fetchRecentAlerts();
    }
  }, [user, profile]);

  const fetchRecentAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from('emergency_alerts')
        .select(`
          *,
          sender:profiles(full_name)
        `)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setRecentAlerts(data || []);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const handleSendAlert = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.message.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    if (!confirm('Are you sure you want to send this emergency alert? All users will be notified immediately.')) {
      return;
    }

    try {
      setSending(true);

      // Create the alert
      const { data: alert, error: alertError } = await supabase
        .from('emergency_alerts')
        .insert({
          title: formData.title.trim(),
          message: formData.message.trim(),
          severity: formData.severity,
          target_audience: formData.target,
          sender_id: user.id,
          village_id: formData.target === 'village' ? profile.village_id : null
        })
        .select()
        .single();

      if (alertError) throw alertError;

      // Get target users
      let usersQuery = supabase
        .from('profiles')
        .select('id, fcm_token');

      if (formData.target === 'village') {
        usersQuery = usersQuery.eq('village_id', profile.village_id);
      }

      const { data: users, error: usersError } = await usersQuery;
      if (usersError) throw usersError;

      // Create notifications for all users
      const notifications = users.map(u => ({
        user_id: u.id,
        type: 'emergency_alert',
        title: formData.title,
        message: formData.message,
        data: { alert_id: alert.id, severity: formData.severity },
        read: false
      }));

      const { error: notifError } = await supabase
        .from('notifications')
        .insert(notifications);

      if (notifError) throw notifError;

      // Reset form
      setFormData({
        title: '',
        message: '',
        severity: 'medium',
        target: 'all'
      });

      // Refresh alerts list
      await fetchRecentAlerts();

      alert(`Alert sent successfully to ${users.length} users!`);

    } catch (error) {
      console.error('Error sending alert:', error);
      alert('Failed to send alert. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const getSeverityBadge = (severity) => {
    const option = severityOptions.find(o => o.value === severity);
    if (!option) return null;

    return (
      <span 
        className="severity-badge" 
        style={{ backgroundColor: option.color }}
      >
        <option.icon size={14} />
        {option.label}
      </span>
    );
  };

  return (
    <div className="emergency-alert-page">
      {/* Header */}
      <div className="alert-header">
        <button className="back-btn" onClick={() => navigate('/admin')}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-content">
          <AlertTriangle size={28} />
          <div>
            <h1>Emergency Alerts</h1>
            <p>Send urgent notifications to users</p>
          </div>
        </div>
      </div>

      {/* Alert Form */}
      <Card className="alert-form-card">
        <div className="form-header">
          <Zap size={24} />
          <h2>Create Emergency Alert</h2>
        </div>

        <form onSubmit={handleSendAlert} className="alert-form">
          <div className="form-group">
            <label htmlFor="title">Alert Title *</label>
            <input
              id="title"
              type="text"
              placeholder="e.g., Flash Flood Warning"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Alert Message *</label>
            <textarea
              id="message"
              placeholder="Provide clear and concise information about the emergency..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              maxLength={500}
              required
            />
            <span className="char-count">{formData.message.length}/500</span>
          </div>

          <div className="form-group">
            <label>Severity Level</label>
            <div className="severity-options">
              {severityOptions.map(option => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`severity-option ${formData.severity === option.value ? 'active' : ''}`}
                    style={{
                      borderColor: formData.severity === option.value ? option.color : undefined,
                      backgroundColor: formData.severity === option.value ? `${option.color}15` : undefined
                    }}
                    onClick={() => setFormData({ ...formData, severity: option.value })}
                  >
                    <Icon size={20} style={{ color: option.color }} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-group">
            <label>Target Audience</label>
            <div className="target-options">
              {targetOptions.map(option => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`target-option ${formData.target === option.value ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, target: option.value })}
                  >
                    <Icon size={20} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-actions">
            <Button
              type="submit"
              variant="danger"
              fullWidth
              disabled={sending}
            >
              {sending ? (
                <>
                  <div className="spinner-small"></div>
                  Sending Alert...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Emergency Alert
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>

      {/* Recent Alerts */}
      <section className="recent-alerts-section">
        <h2>Recent Alerts</h2>
        {recentAlerts.length === 0 ? (
          <Card className="empty-alerts">
            <Bell size={48} />
            <p>No emergency alerts sent yet</p>
          </Card>
        ) : (
          <div className="alerts-list">
            {recentAlerts.map(alert => (
              <Card key={alert.id} className="alert-item">
                <div className="alert-item-header">
                  {getSeverityBadge(alert.severity)}
                  <span className="alert-time">
                    <Clock size={14} />
                    {formatTimeAgo(alert.created_at)}
                  </span>
                </div>
                <h3>{alert.title}</h3>
                <p>{alert.message}</p>
                <div className="alert-meta">
                  <span>Sent by {alert.sender?.full_name}</span>
                  <span className="target-badge">
                    <Users size={14} />
                    {alert.target_audience === 'all' ? 'All Users' : 'Village Only'}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default EmergencyAlert;
