import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ServiceCard.css';

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <Link to={service.path} className="service-card">
      <div className="service-icon" style={{ backgroundColor: `${service.color}20` }}>
        <Icon size={32} style={{ color: service.color }} />
      </div>
      <div className="service-content">
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.description}</p>
      </div>
      <div className="service-arrow">
        <ArrowRight size={20} />
      </div>
    </Link>
  );
};

export default ServiceCard;
