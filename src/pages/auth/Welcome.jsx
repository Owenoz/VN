import { Link } from 'react-router-dom';
import { Users, TrendingUp, Shield, Heart } from 'lucide-react';
import Button from '../../components/common/Button';
import './Welcome.css';

const Welcome = () => {
  const features = [
    {
      icon: Users,
      title: 'Community Connection',
      description: 'Connect with neighbors, share news, and stay informed about village activities'
    },
    {
      icon: TrendingUp,
      title: 'Local Marketplace',
      description: 'Buy and sell products, book boda rides, find jobs and discover local businesses'
    },
    {
      icon: Shield,
      title: 'Village Administration',
      description: 'Report issues, access public services, and participate in community decisions'
    },
    {
      icon: Heart,
      title: 'Support Local',
      description: 'Discover SACCOs, support farmers, and help build a stronger community together'
    }
  ];

  return (
    <div className="welcome-page">
      <div className="welcome-hero">
        <h2 className="welcome-title">Welcome to Village Connect</h2>
        <p className="welcome-subtitle">
          The digital home of Kibiri. Connect, discover, and grow with your community.
        </p>
      </div>

      <div className="welcome-features">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">
              <feature.icon size={28} />
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="welcome-actions">
        <Link to="/register">
          <Button size="lg" fullWidth>
            Create Account
          </Button>
        </Link>
        <Link to="/login">
          <Button variant="outline" size="lg" fullWidth>
            Log In
          </Button>
        </Link>
      </div>

      <p className="welcome-village">Starting with Kibiri, expanding across Uganda</p>
    </div>
  );
};

export default Welcome;
