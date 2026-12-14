import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Phone, Lock, Sun, Moon, Globe, Wifi, 
  Bell, Shield, HelpCircle, Info, LogOut
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Settings.css';

const Settings = () => {
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const { 
    theme, toggleTheme, 
    language, changeLanguage, 
    lowDataMode, toggleLowDataMode,
    notificationsEnabled, toggleNotifications 
  } = useApp();

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (!confirm('Are you sure you want to log out?')) return;

    setLoading(true);
    const { error } = await signOut();
    
    if (!error) {
      navigate('/welcome');
    } else {
      setLoading(false);
      alert('Failed to log out. Please try again.');
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">Manage your account and preferences</p>
      </div>

      {/* Account Section */}
      <div className="settings-section">
        <h2 className="section-title">Account</h2>
        
        <Card padding="md" className="setting-item">
          <div className="setting-info">
            <User size={20} />
            <div>
              <div className="setting-label">Full Name</div>
              <div className="setting-value">{profile?.full_name || 'Not set'}</div>
            </div>
          </div>
        </Card>

        <Card padding="md" className="setting-item">
          <div className="setting-info">
            <Mail size={20} />
            <div>
              <div className="setting-label">Email</div>
              <div className="setting-value">{user?.email || 'Not set'}</div>
            </div>
          </div>
        </Card>

        <Card padding="md" className="setting-item">
          <div className="setting-info">
            <Phone size={20} />
            <div>
              <div className="setting-label">Phone</div>
              <div className="setting-value">{profile?.phone || 'Not set'}</div>
            </div>
          </div>
        </Card>

        <Card padding="md" className="setting-item clickable">
          <div className="setting-info">
            <Lock size={20} />
            <div>
              <div className="setting-label">Change Password</div>
              <div className="setting-description">Update your password</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Appearance Section */}
      <div className="settings-section">
        <h2 className="section-title">Appearance</h2>
        
        <Card padding="md" className="setting-item">
          <div className="setting-info">
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            <div>
              <div className="setting-label">Theme</div>
              <div className="setting-description">
                {theme === 'dark' ? 'Dark mode' : 'Light mode'}
              </div>
            </div>
          </div>
          <button className="toggle-btn" onClick={toggleTheme}>
            <div className={`toggle-switch ${theme === 'dark' ? 'active' : ''}`}>
              <div className="toggle-handle"></div>
            </div>
          </button>
        </Card>
      </div>

      {/* Language Section */}
      <div className="settings-section">
        <h2 className="section-title">Language</h2>
        
        <Card padding="md" className="setting-item">
          <div className="setting-info">
            <Globe size={20} />
            <div>
              <div className="setting-label">Language</div>
              <div className="setting-description">Currently: {language === 'en' ? 'English' : 'Swahili'}</div>
            </div>
          </div>
          <select 
            value={language} 
            onChange={(e) => changeLanguage(e.target.value)}
            className="language-select"
          >
            <option value="en">English</option>
            <option value="sw">Swahili</option>
          </select>
        </Card>
      </div>

      {/* Data & Performance */}
      <div className="settings-section">
        <h2 className="section-title">Data & Performance</h2>
        
        <Card padding="md" className="setting-item">
          <div className="setting-info">
            <Wifi size={20} />
            <div>
              <div className="setting-label">Low Data Mode</div>
              <div className="setting-description">
                Reduce data usage and animations
              </div>
            </div>
          </div>
          <button className="toggle-btn" onClick={toggleLowDataMode}>
            <div className={`toggle-switch ${lowDataMode ? 'active' : ''}`}>
              <div className="toggle-handle"></div>
            </div>
          </button>
        </Card>
      </div>

      {/* Notifications */}
      <div className="settings-section">
        <h2 className="section-title">Notifications</h2>
        
        <Card padding="md" className="setting-item">
          <div className="setting-info">
            <Bell size={20} />
            <div>
              <div className="setting-label">Push Notifications</div>
              <div className="setting-description">
                Receive notifications
              </div>
            </div>
          </div>
          <button className="toggle-btn" onClick={toggleNotifications}>
            <div className={`toggle-switch ${notificationsEnabled ? 'active' : ''}`}>
              <div className="toggle-handle"></div>
            </div>
          </button>
        </Card>
      </div>

      {/* More */}
      <div className="settings-section">
        <h2 className="section-title">More</h2>
        
        <Card padding="md" className="setting-item clickable">
          <div className="setting-info">
            <Shield size={20} />
            <div>
              <div className="setting-label">Privacy Policy</div>
            </div>
          </div>
        </Card>

        <Card padding="md" className="setting-item clickable">
          <div className="setting-info">
            <HelpCircle size={20} />
            <div>
              <div className="setting-label">Help & Support</div>
            </div>
          </div>
        </Card>

        <Card padding="md" className="setting-item clickable">
          <div className="setting-info">
            <Info size={20} />
            <div>
              <div className="setting-label">About Village Connect</div>
              <div className="setting-description">Version 2.0.0</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Logout */}
      <div className="settings-section">
        <Button 
          variant="danger" 
          fullWidth 
          size="lg"
          icon={<LogOut size={18} />}
          onClick={handleLogout}
          loading={loading}
        >
          Log Out
        </Button>
      </div>

      <div className="settings-footer">
        <p>OUR VILLAGE. OUR VOICE. OUR FUTURE.</p>
        <p>&copy; 2024 Village Connect. Connecting Kibiri, Building Uganda.</p>
      </div>
    </div>
  );
};

export default Settings;
