import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import AppRoutes from './routes/AppRoutes';
import OfflineIndicator from './components/common/OfflineIndicator';
import ErrorBoundary from './components/common/ErrorBoundary';
import './styles/global.css';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AppProvider>
          <AuthProvider>
            <OfflineIndicator />
            <AppRoutes />
          </AuthProvider>
        </AppProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
