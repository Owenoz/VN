import { Home, Compass, PlusCircle, MessageCircle, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import UnreadBadge from '../messages/UnreadBadge';
import './BottomNav.css';

const BottomNav = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/explore', icon: Compass, label: 'Explore' },
    { to: '/create', icon: PlusCircle, label: 'Create', highlight: true },
    { to: '/messages', icon: MessageCircle, label: 'Messages' },
    { to: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-content">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => 
              `bottom-nav-item ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`
            }
          >
            <item.icon size={24} />
            {item.to === '/messages' && <UnreadBadge />}
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
