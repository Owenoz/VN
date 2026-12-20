import { Link } from 'react-router-dom';
import { Users, ShoppingBag, Shield, Heart, ArrowRight, User } from 'lucide-react';
import './Welcome.css';

const Welcome = () => {
  const features = [
    {
      icon: '👥',
      title: 'Community Connection',
      description: 'Connect with neighbors, share news, and stay informed about village activities and events'
    },
    {
      icon: '🛒',
      title: 'Local Marketplace',
      description: 'Buy and sell products, book boda rides, find jobs and discover local businesses easily'
    },
    {
      icon: '🏛️',
      title: 'Village Leadership',
      description: 'Meet your leaders, report issues, access public services, and participate in decisions'
    },
    {
      icon: '❤️',
      title: 'Support Local Economy',
      description: 'Join SACCOs, support farmers, find housing, and help build a stronger community'
    },
    {
      icon: '🏥',
      title: 'Health & Education',
      description: 'Find health facilities, schools, scholarships, and emergency services in your village'
    },
    {
      icon: '📢',
      title: 'Stay Informed',
      description: 'Get announcements, public notices, participate in polls, and never miss important updates'
    }
  ];

  return (
    <div className="welcome-page">
      <div className="welcome-hero">
        <div className="welcome-logo">
          <img src="/logo.png" alt="Kibiri Connect" />
        </div>
        <h1 className="welcome-title">Kibiri Connect</h1>
        <p className="welcome-subtitle">
          Your Digital Village Platform. Connect, discover, and grow with our community in one powerful app.
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">500+</span>
            <span className="stat-label">Residents</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">50+</span>
            <span className="stat-label">Businesses</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">24/7</span>
            <span className="stat-label">Connected</span>
          </div>
        </div>
      </div>

      <div className="welcome-content">
        <h2 className="section-title">Everything Your Village Needs</h2>
        
        <div className="welcome-features">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="welcome-actions">
          <Link to="/register" className="action-btn btn-register">
            <User size={20} />
            Create Account
            <ArrowRight size={20} />
          </Link>
          <Link to="/login" className="action-btn btn-login">
            Log In
          </Link>
        </div>

        <div className="testimonial-section">
          <h2 className="section-title">What Our Community Says</h2>
          <div className="testimonial-card">
            <p className="testimonial-text">
              "Kibiri Connect has transformed how we do business in our village. I can now sell my produce online and customers can easily reach me!"
            </p>
            <p className="testimonial-author">Mama Rose</p>
            <p className="testimonial-role">Local Business Owner</p>
          </div>
        </div>
      </div>

      <div className="welcome-footer">
        <p>
          Made with <span className="footer-ugandan-flag">🇺🇬</span> for Kibiri Village, Uganda
        </p>
        <p style={{marginTop: '0.5rem'}}>Starting with Kibiri, expanding across all Ugandan villages</p>
      </div>
    </div>
  );
};

export default Welcome;
