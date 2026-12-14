import { createContext, useContext, useState, useEffect } from 'react';
import { SETTINGS_KEYS, DEFAULT_VILLAGE } from '../config/constants';

const AppContext = createContext({});

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(SETTINGS_KEYS.THEME) || 'light';
  });

  // Language
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem(SETTINGS_KEYS.LANGUAGE) || 'en';
  });

  // Low Data Mode
  const [lowDataMode, setLowDataMode] = useState(() => {
    const saved = localStorage.getItem(SETTINGS_KEYS.LOW_DATA_MODE);
    return saved ? JSON.parse(saved) : false;
  });

  // Current Village
  const [currentVillage, setCurrentVillage] = useState(DEFAULT_VILLAGE);

  // Notifications
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem(SETTINGS_KEYS.NOTIFICATIONS_ENABLED);
    return saved ? JSON.parse(saved) : true;
  });

  // Online Status
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(SETTINGS_KEYS.THEME, theme);
  }, [theme]);

  // Apply low data mode
  useEffect(() => {
    document.documentElement.setAttribute('data-low-data', lowDataMode.toString());
    localStorage.setItem(SETTINGS_KEYS.LOW_DATA_MODE, JSON.stringify(lowDataMode));
  }, [lowDataMode]);

  // Save language preference
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEYS.LANGUAGE, language);
  }, [language]);

  // Save notifications preference
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEYS.NOTIFICATIONS_ENABLED, JSON.stringify(notificationsEnabled));
  }, [notificationsEnabled]);

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleLowDataMode = () => {
    setLowDataMode(prev => !prev);
  };

  const toggleNotifications = () => {
    setNotificationsEnabled(prev => !prev);
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  const value = {
    theme,
    setTheme,
    toggleTheme,
    language,
    changeLanguage,
    lowDataMode,
    toggleLowDataMode,
    currentVillage,
    setCurrentVillage,
    notificationsEnabled,
    toggleNotifications,
    isOnline
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
