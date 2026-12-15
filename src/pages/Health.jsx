import { useState } from 'react';
import './Health.css';

const Health = () => {
  const [facilities] = useState([
    {
      id: 1,
      name: 'Kibiri Health Center III',
      type: 'Health Center',
      services: ['General Consultation', 'Immunization', 'Maternity', 'HIV Testing', 'TB Treatment'],
      hours: 'Mon-Fri: 8AM-5PM, Sat: 8AM-1PM',
      contact: '0756123456',
      incharge: 'Dr. Mukasa James',
      emergency: true
    },
    {
      id: 2,
      name: 'Village Pharmacy',
      type: 'Pharmacy',
      services: ['Prescription Drugs', 'OTC Medicines', 'Medical Supplies', 'Health Consultation'],
      hours: 'Mon-Sun: 8AM-8PM',
      contact: '0772987654',
      incharge: 'Pharmacist Nambi Sarah',
      emergency: false
    },
    {
      id: 3,
      name: 'Traditional Healer - Ssebadduka',
      type: 'Traditional Medicine',
      services: ['Herbal Treatment', 'Traditional Consultation', 'Massage Therapy'],
      hours: 'By Appointment',
      contact: '0701234567',
      incharge: 'Mzee Ssebadduka',
      emergency: false
    },
    {
      id: 4,
      name: 'Community Health Worker - Grace',
      type: 'Community Health',
      services: ['Home Visits', 'Health Education', 'First Aid', 'Referrals'],
      hours: 'Mon-Sat: 8AM-5PM',
      contact: '0787654321',
      incharge: 'Nakato Grace',
      emergency: true
    }
  ]);

  const [healthTips] = useState([
    'Boil or treat drinking water to prevent waterborne diseases',
    'Use mosquito nets to prevent malaria',
    'Wash hands with soap before eating and after using toilet',
    'Complete your immunization schedule',
    'Seek medical attention early when sick'
  ]);

  return (
    <div className="health-page">
      <div className="health-header">
        <h1>Health Directory</h1>
        <button className="btn-emergency">🚨 Emergency: 911</button>
      </div>

      <div className="health-tips-banner">
        <h3>💡 Health Tips</h3>
        <ul>
          {healthTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="facilities-grid">
        {facilities.map(facility => (
          <div key={facility.id} className="facility-card">
            {facility.emergency && (
              <div className="emergency-badge">🚨 Emergency Services</div>
            )}
            
            <h3 className="facility-name">{facility.name}</h3>
            <div className="facility-type">{facility.type}</div>
            
            <div className="facility-info">
              <div className="info-section">
                <h4>Services Offered:</h4>
                <ul className="services-list">
                  {facility.services.map((service, idx) => (
                    <li key={idx}>✓ {service}</li>
                  ))}
                </ul>
              </div>
              
              <div className="info-section">
                <div className="info-item">
                  <span className="icon">👤</span>
                  <span><strong>In-charge:</strong> {facility.incharge}</span>
                </div>
                
                <div className="info-item">
                  <span className="icon">🕐</span>
                  <span><strong>Hours:</strong> {facility.hours}</span>
                </div>
              </div>
            </div>

            <a href={`tel:${facility.contact}`} className="btn-call-facility">
              📞 Call Now
            </a>
          </div>
        ))}
      </div>

      <div className="emergency-contacts">
        <h3>Emergency Contacts</h3>
        <div className="emergency-grid">
          <div className="emergency-item">
            <span className="emergency-icon">🚑</span>
            <div>
              <div className="emergency-label">Ambulance</div>
              <a href="tel:911">911</a>
            </div>
          </div>
          
          <div className="emergency-item">
            <span className="emergency-icon">🚨</span>
            <div>
              <div className="emergency-label">Police</div>
              <a href="tel:999">999</a>
            </div>
          </div>
          
          <div className="emergency-item">
            <span className="emergency-icon">🔥</span>
            <div>
              <div className="emergency-label">Fire Brigade</div>
              <a href="tel:0800199699">0800 199 699</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Health;
