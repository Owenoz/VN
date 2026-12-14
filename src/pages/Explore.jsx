import { 
  ShoppingBag, Bike, Building2, Briefcase, Sprout, Calendar, 
  Home as HouseIcon, HelpCircle, Stethoscope, GraduationCap,
  BarChart3, Megaphone, Wrench
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ServiceCard from '../components/common/ServiceCard';
import './Explore.css';

const Explore = () => {
  const { profile } = useAuth();

  const services = [
    {
      id: 'marketplace',
      title: 'Marketplace',
      description: 'Buy and sell products in your community',
      icon: ShoppingBag,
      path: '/marketplace',
      color: '#FF9800'
    },
    {
      id: 'boda',
      title: 'Book a Boda',
      description: 'Request rides from verified boda riders',
      icon: Bike,
      path: '/boda',
      color: '#2196F3'
    },
    {
      id: 'sacco',
      title: 'SACCOs',
      description: 'Find savings and credit cooperatives',
      icon: Building2,
      path: '/sacco',
      color: '#4CAF50'
    },
    {
      id: 'business',
      title: 'Businesses',
      description: 'Discover local businesses and services',
      icon: Briefcase,
      path: '/business',
      color: '#9C27B0'
    },
    {
      id: 'jobs',
      title: 'Jobs',
      description: 'Find employment opportunities',
      icon: Briefcase,
      path: '/jobs',
      color: '#F44336'
    },
    {
      id: 'agriculture',
      title: 'Agriculture',
      description: 'Buy and sell agricultural products',
      icon: Sprout,
      path: '/agriculture',
      color: '#8BC34A'
    },
    {
      id: 'events',
      title: 'Events',
      description: 'Community events and activities',
      icon: Calendar,
      path: '/events',
      color: '#E91E63'
    },
    {
      id: 'housing',
      title: 'Housing',
      description: 'Find houses and rooms for rent',
      icon: HouseIcon,
      path: '/housing',
      color: '#795548'
    },
    {
      id: 'lost-found',
      title: 'Lost & Found',
      description: 'Report lost or found items',
      icon: HelpCircle,
      path: '/lost-found',
      color: '#607D8B'
    },
    {
      id: 'services',
      title: 'Local Services',
      description: 'Plumbers, electricians, mechanics',
      icon: Wrench,
      path: '/services',
      color: '#FF5722'
    },
    {
      id: 'health',
      title: 'Health Directory',
      description: 'Clinics, pharmacies, health facilities',
      icon: Stethoscope,
      path: '/health',
      color: '#00BCD4'
    },
    {
      id: 'education',
      title: 'Education',
      description: 'Schools, tutors, training centres',
      icon: GraduationCap,
      path: '/education',
      color: '#3F51B5'
    },
    {
      id: 'polls',
      title: 'Community Polls',
      description: 'Participate in community decisions',
      icon: BarChart3,
      path: '/polls',
      color: '#009688'
    },
    {
      id: 'notices',
      title: 'Public Notices',
      description: 'Important village announcements',
      icon: Megaphone,
      path: '/notices',
      color: '#FFC107'
    }
  ];

  return (
    <div className="explore-page">
      <div className="explore-header">
        <h1 className="explore-title">Explore {profile?.village || 'Kibiri'}</h1>
        <p className="explore-subtitle">
          Discover services, connect with businesses, and engage with your community
        </p>
      </div>

      <div className="services-grid">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="explore-footer">
        <p>More services coming soon!</p>
      </div>
    </div>
  );
};

export default Explore;
