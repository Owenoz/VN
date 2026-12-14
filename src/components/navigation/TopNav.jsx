import { Menu, Bell, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './TopNav.css';

const TopNav = ({ onMenuClick }) => {
  const { profile } = useAuth();

  return (
    <nav className="top-nav">
      <div className="top-nav-content">
        <div className="top-nav-left">
          <button className="menu-btn" onClick={onMenuClick} aria-label="Menu">
            <Menu size={24} />
          </button>
          
          <Link to="/" className="top-nav-brand">
            <div className="brand-logo">VC</div>
            <span className="brand-name">Village Connect</span>
          </Link>
        </div>

        <div className="top-nav-right">
          <Link to="/search" className="nav-icon-btn" aria-label="Search">
            <Search size={20} />
          </Link>
          
          <Link to="/notifications" className="nav-icon-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-badge">3</span>
          </Link>
          
          <Link to="/profile" className="nav-avatar">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt={profile.full_name} />
            ) : (
              <div className="avatar-placeholder">
                {profile?.full_name?.charAt(0) || 'U'}
              </div>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
