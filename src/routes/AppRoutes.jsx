import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';

// Auth Pages
import Welcome from '../pages/auth/Welcome';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Main Pages
import Home from '../pages/Home';
import Explore from '../pages/Explore';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import NotFound from '../pages/NotFound';

// Marketplace
import Marketplace from '../pages/marketplace/Marketplace';
import ProductDetails from '../pages/marketplace/ProductDetails';
import CreateListing from '../pages/marketplace/CreateListing';

// Boda
import BodaHome from '../pages/boda/BodaHome';
import BookRide from '../pages/boda/BookRide';
import RiderDashboard from '../pages/boda/RiderDashboard';

// Phase 5: Community Services
import Sacco from '../pages/Sacco';
import Business from '../pages/Business';
import Jobs from '../pages/Jobs';
import Agriculture from '../pages/Agriculture';
import CreateAgriListing from '../pages/agriculture/CreateAgriListing';

// Additional Pages
import Create from '../pages/Create';
import Events from '../pages/Events';
import Housing from '../pages/Housing';
import LostFound from '../pages/LostFound';
import Services from '../pages/Services';
import Health from '../pages/Health';
import Education from '../pages/Education';
import Polls from '../pages/Polls';
import Notices from '../pages/Notices';
import VillageLeaders from '../pages/VillageLeaders';

// Phase 6: Messaging
import Messages from '../pages/Messages';
import ChatThread from '../pages/ChatThread';
import NewConversation from '../pages/NewConversation';

// Phase 7: Administration
import AdminDashboard from '../pages/admin/AdminDashboard';
import ContentModeration from '../pages/admin/ContentModeration';
import EmergencyAlert from '../pages/admin/EmergencyAlert';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/welcome" replace />;
  }

  return children;
};

// Public Route (redirects if already logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/welcome" element={
        <PublicRoute>
          <AuthLayout><Welcome /></AuthLayout>
        </PublicRoute>
      } />
      
      <Route path="/login" element={
        <PublicRoute>
          <AuthLayout><Login /></AuthLayout>
        </PublicRoute>
      } />
      
      <Route path="/register" element={
        <PublicRoute>
          <AuthLayout><Register /></AuthLayout>
        </PublicRoute>
      } />
      
      <Route path="/forgot-password" element={
        <PublicRoute>
          <AuthLayout><ForgotPassword /></AuthLayout>
        </PublicRoute>
      } />

      {/* Protected Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout><Home /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/explore" element={
        <ProtectedRoute>
          <MainLayout><Explore /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/profile/:userId?" element={
        <ProtectedRoute>
          <MainLayout><Profile /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/settings" element={
        <ProtectedRoute>
          <MainLayout><Settings /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Marketplace Routes */}
      <Route path="/marketplace" element={
        <ProtectedRoute>
          <MainLayout><Marketplace /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/marketplace/product/:id" element={
        <ProtectedRoute>
          <MainLayout><ProductDetails /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/marketplace/create" element={
        <ProtectedRoute>
          <MainLayout><CreateListing /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Boda Routes */}
      <Route path="/boda" element={
        <ProtectedRoute>
          <MainLayout><BodaHome /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/boda/book" element={
        <ProtectedRoute>
          <MainLayout><BookRide /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/boda/rider-dashboard" element={
        <ProtectedRoute>
          <MainLayout><RiderDashboard /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Phase 5: Community Services Routes */}
      <Route path="/sacco" element={
        <ProtectedRoute>
          <MainLayout><Sacco /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/business" element={
        <ProtectedRoute>
          <MainLayout><Business /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/jobs" element={
        <ProtectedRoute>
          <MainLayout><Jobs /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/agriculture" element={
        <ProtectedRoute>
          <MainLayout><Agriculture /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/agriculture/create" element={
        <ProtectedRoute>
          <MainLayout><CreateAgriListing /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Additional Community Pages */}
      <Route path="/create" element={
        <ProtectedRoute>
          <MainLayout><Create /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/events" element={
        <ProtectedRoute>
          <MainLayout><Events /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/housing" element={
        <ProtectedRoute>
          <MainLayout><Housing /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/lost-found" element={
        <ProtectedRoute>
          <MainLayout><LostFound /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/services" element={
        <ProtectedRoute>
          <MainLayout><Services /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/health" element={
        <ProtectedRoute>
          <MainLayout><Health /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/education" element={
        <ProtectedRoute>
          <MainLayout><Education /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/polls" element={
        <ProtectedRoute>
          <MainLayout><Polls /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/notices" element={
        <ProtectedRoute>
          <MainLayout><Notices /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/village-leaders" element={
        <ProtectedRoute>
          <MainLayout><VillageLeaders /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Search and Notifications (placeholder routes) */}
      <Route path="/search" element={
        <ProtectedRoute>
          <MainLayout><Explore /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/notifications" element={
        <ProtectedRoute>
          <MainLayout><Home /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Phase 6: Messaging Routes */}
      <Route path="/messages" element={
        <ProtectedRoute>
          <MainLayout><Messages /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/messages/new" element={
        <ProtectedRoute>
          <MainLayout><NewConversation /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/messages/:conversationId" element={
        <ProtectedRoute>
          <MainLayout><ChatThread /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Phase 7: Administration Routes */}
      <Route path="/admin" element={
        <ProtectedRoute>
          <MainLayout><AdminDashboard /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/admin/content" element={
        <ProtectedRoute>
          <MainLayout><ContentModeration /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/admin/reports" element={
        <ProtectedRoute>
          <MainLayout><ContentModeration /></MainLayout>
        </ProtectedRoute>
      } />

      <Route path="/admin/emergency" element={
        <ProtectedRoute>
          <MainLayout><EmergencyAlert /></MainLayout>
        </ProtectedRoute>
      } />
      
      {/* Admin placeholder routes */}
      <Route path="/admin/users" element={
        <ProtectedRoute>
          <MainLayout><AdminDashboard /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/analytics" element={
        <ProtectedRoute>
          <MainLayout><AdminDashboard /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/verification" element={
        <ProtectedRoute>
          <MainLayout><AdminDashboard /></MainLayout>
        </ProtectedRoute>
      } />

      {/* Boda additional routes */}
      <Route path="/boda/riders" element={
        <ProtectedRoute>
          <MainLayout><BodaHome /></MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/boda/register-rider" element={
        <ProtectedRoute>
          <MainLayout><RiderDashboard /></MainLayout>
        </ProtectedRoute>
      } />

      {/* 404 Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
