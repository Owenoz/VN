import { 
  Home, Compass, ShoppingBag, Bike, Building2, Briefcase, 
  Sprout, Calendar, Home as HouseIcon, AlertCircle, Settings,
  X, Shield
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const { profile, isAdmin } = useAuth();

  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/explore', icon: Compass, label: 'Explore Kibiri' },
    { to: '/marketplace', icon: ShoppingBag, label: 'Marketplace' },
    { to: '/boda', icon: Bike, label: 'Book a Boda' },
    { to: '/saccos', icon: Building2, label: 'SACCOs' },
    { to: '/businesses', icon: Briefcase, label: 'Businesses' },
    { to: '/jobs', icon: Briefcase, label: 'Jobs' },
    { to: '/agriculture', icon: Sprout, label: 'Agriculture' },
    { to: '/events', icon: Calendar, label: 'Events' },
    { to: '/housing', icon: HouseIcon, label: 'Housing' },
    { to: '/emergency', icon: AlertCircle, label: 'Emergency Centre', highlight: true }
  ];

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-logo">VC</div>
            <div>
              <h3>Village Connect</h3>
              <p>{profile?.village || 'Kibiri'}</p>
            </div>
          </div>
          <button className="sidebar-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => 
                `sidebar-item ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`
              }
              onClick={onClose}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}

          {isAdmin() && (
            <>
              <div className="sidebar-divider"></div>
              <NavLink
                to="/admin"
                className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Shield size={20} />
                <span>Administration</span>
              </NavLink>
            </>
          )}

          <div className="sidebar-divider"></div>
          
          <NavLink
            to="/settings"
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-tagline">OUR VILLAGE. OUR VOICE. OUR FUTURE.</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
