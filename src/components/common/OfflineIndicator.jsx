import { WifiOff } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import './OfflineIndicator.css';

const OfflineIndicator = () => {
  const { isOnline } = useApp();

  if (isOnline) return null;

  return (
    <div className="offline-indicator">
      <WifiOff size={16} />
      <span>You are offline. Some features may not be available.</span>
    </div>
  );
};

export default OfflineIndicator;
