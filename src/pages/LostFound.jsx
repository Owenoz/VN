import { useState } from 'react';
import './LostFound.css';

const LostFound = () => {
  const [items] = useState([
    {
      id: 1,
      type: 'Lost',
      title: 'Lost: Black Nokia Phone',
      date: '2026-12-14',
      location: 'Near Trading Center',
      description: 'Lost black Nokia phone with cracked screen. Has family photos. Reward offered.',
      contact: '0756123456',
      reportedBy: 'Nakato Grace',
      status: 'Active'
    },
    {
      id: 2,
      type: 'Found',
      title: 'Found: Brown Wallet',
      date: '2026-12-13',
      location: 'Village Road',
      description: 'Found brown leather wallet with ID card inside. Contact to claim.',
      contact: '0772987654',
      reportedBy: 'Ssemakula Peter',
      status: 'Active'
    },
    {
      id: 3,
      type: 'Lost',
      title: 'Lost: Black Goat',
      date: '2026-12-12',
      location: 'Near Church',
      description: 'Medium-sized black goat with white patch on face. Last seen near church.',
      contact: '0701234567',
      reportedBy: 'Nambi Mary',
      status: 'Active'
    },
    {
      id: 4,
      type: 'Found',
      title: 'Found: Child\'s School Bag',
      date: '2026-12-11',
      location: 'Primary School',
      description: 'Red backpack with exercise books and pencil case. Owner can claim at school office.',
      contact: '0787654321',
      reportedBy: 'Teacher Mukasa',
      status: 'Claimed'
    }
  ]);

  return (
    <div className="lost-found-page">
      <div className="page-header">
        <h1>Lost & Found</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Report Item
        </button>
      </div>

      <div className="filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Lost</button>
        <button className="filter-btn">Found</button>
        <button className="filter-btn">Claimed</button>
      </div>

      <div className="items-grid">
        {items.map(item => (
          <div key={item.id} className={`item-card ${item.type.toLowerCase()}`}>
            <div className="item-header">
              <div className={`item-badge ${item.type.toLowerCase()}`}>
                {item.type === 'Lost' ? '🔍' : '✅'} {item.type}
              </div>
              <div className={`status-badge ${item.status.toLowerCase()}`}>
                {item.status}
              </div>
            </div>
            
            <h3 className="item-title">{item.title}</h3>
            
            <div className="item-info">
              <div className="info-row">
                <span className="icon">📍</span>
                <span>{item.location}</span>
              </div>
              
              <div className="info-row">
                <span className="icon">📅</span>
                <span>{new Date(item.date).toLocaleDateString('en-UG')}</span>
              </div>
              
              <div className="info-row">
                <span className="icon">👤</span>
                <span>{item.reportedBy}</span>
              </div>
            </div>

            <p className="item-description">{item.description}</p>

            {item.status === 'Active' && (
              <a href={`tel:${item.contact}`} className="btn-contact-item">
                📞 Contact
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LostFound;
