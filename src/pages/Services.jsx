import { useState } from 'react';
import './Services.css';

const Services = () => {
  const [services] = useState([
    {
      id: 1,
      name: 'Kibiri Health Center III',
      category: 'Health',
      description: 'Primary healthcare, immunization, maternity services',
      hours: 'Mon-Fri: 8AM-5PM, Sat: 8AM-1PM',
      contact: '0756123456',
      location: 'Village Center',
      icon: '🏥'
    },
    {
      id: 2,
      name: 'Kibiri Primary School',
      category: 'Education',
      description: 'P.1 to P.7, government-aided school',
      hours: 'Mon-Fri: 7AM-4PM',
      contact: '0772987654',
      location: 'Near Church',
      icon: '🏫'
    },
    {
      id: 3,
      name: 'Village Pharmacy',
      category: 'Health',
      description: 'Drugs, medical supplies, consultation',
      hours: 'Mon-Sun: 8AM-8PM',
      contact: '0701234567',
      location: 'Trading Center',
      icon: '💊'
    },
    {
      id: 4,
      name: 'Welding & Fabrication',
      category: 'Technical',
      description: 'Metal work, gates, windows, repairs',
      hours: 'Mon-Sat: 8AM-6PM',
      contact: '0787654321',
      location: 'Workshop Road',
      icon: '🔧'
    },
    {
      id: 5,
      name: 'Hair Salon - Beauty Touch',
      category: 'Beauty',
      description: 'Hairdressing, braiding, styling',
      hours: 'Tue-Sun: 9AM-7PM',
      contact: '0712345678',
      location: 'Main Road',
      icon: '💇'
    },
    {
      id: 6,
      name: 'Village Grinding Mill',
      category: 'Agriculture',
      description: 'Maize, millet, cassava grinding',
      hours: 'Mon-Sat: 7AM-6PM',
      contact: '0765432109',
      location: 'Near Market',
      icon: '⚙️'
    }
  ]);

  const categories = ['All', 'Health', 'Education', 'Technical', 'Beauty', 'Agriculture'];

  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Local Services</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Add Service
        </button>
      </div>

      <div className="category-filters">
        {categories.map(cat => (
          <button key={cat} className={`filter-btn ${cat === 'All' ? 'active' : ''}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            
            <div className="service-content">
              <div className="service-header-info">
                <h3 className="service-name">{service.name}</h3>
                <span className="service-category">{service.category}</span>
              </div>
              
              <p className="service-description">{service.description}</p>
              
              <div className="service-details">
                <div className="detail-item">
                  <span className="icon">📍</span>
                  <span>{service.location}</span>
                </div>
                
                <div className="detail-item">
                  <span className="icon">🕐</span>
                  <span>{service.hours}</span>
                </div>
              </div>
              
              <a href={`tel:${service.contact}`} className="btn-call-service">
                📞 Call
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
