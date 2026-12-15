import { useState } from 'react';
import './Events.css';

const Events = () => {
  const [events] = useState([
    {
      id: 1,
      title: 'Village Council Meeting',
      date: '2026-12-20',
      time: '14:00',
      location: 'Community Hall',
      organizer: 'Village Chairman',
      category: 'Government',
      attendees: 45,
      description: 'Monthly village council meeting to discuss community development projects.'
    },
    {
      id: 2,
      title: 'Youth Football Tournament',
      date: '2026-12-22',
      time: '09:00',
      location: 'Village Playground',
      organizer: 'Youth Club',
      category: 'Sports',
      attendees: 120,
      description: 'Annual football tournament for youth teams. Register your team now!'
    },
    {
      id: 3,
      title: 'Women\'s SACCO Meeting',
      date: '2026-12-18',
      time: '15:00',
      location: 'SACCO Office',
      organizer: 'Women\'s SACCO',
      category: 'Finance',
      attendees: 30,
      description: 'Monthly savings meeting and loan applications review.'
    }
  ]);

  const getCategoryColor = (category) => {
    const colors = {
      Government: '#3b82f6',
      Sports: '#10b981',
      Finance: '#f59e0b',
      Social: '#8b5cf6',
      Education: '#ec4899'
    };
    return colors[category] || '#6b7280';
  };

  return (
    <div className="events-page">
      <div className="events-header">
        <h1>Community Events</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Create Event
        </button>
      </div>

      <div className="events-filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Government</button>
        <button className="filter-btn">Sports</button>
        <button className="filter-btn">Social</button>
        <button className="filter-btn">Education</button>
      </div>

      <div className="events-grid">
        {events.map(event => (
          <div key={event.id} className="event-card">
            <div 
              className="event-category-badge"
              style={{ backgroundColor: getCategoryColor(event.category) }}
            >
              {event.category}
            </div>
            
            <h3 className="event-title">{event.title}</h3>
            
            <div className="event-details">
              <div className="event-detail">
                <span className="icon">📅</span>
                <span>{new Date(event.date).toLocaleDateString('en-UG')}</span>
              </div>
              
              <div className="event-detail">
                <span className="icon">🕐</span>
                <span>{event.time}</span>
              </div>
              
              <div className="event-detail">
                <span className="icon">📍</span>
                <span>{event.location}</span>
              </div>
              
              <div className="event-detail">
                <span className="icon">👤</span>
                <span>{event.organizer}</span>
              </div>
            </div>

            <p className="event-description">{event.description}</p>

            <div className="event-footer">
              <div className="event-attendees">
                <span className="icon">👥</span>
                <span>{event.attendees} attending</span>
              </div>
              
              <button className="btn-attend">Attend</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
