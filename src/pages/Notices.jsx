import { useState } from 'react';
import './Notices.css';

const Notices = () => {
  const [notices] = useState([
    {
      id: 1,
      title: 'Village Council Meeting - December 20th',
      category: 'Government',
      priority: 'high',
      date: '2026-12-15',
      content: 'All village residents are invited to attend the monthly council meeting on December 20th at 2:00 PM at the Community Hall. Agenda includes: 2027 budget discussion, road maintenance update, and new development projects.',
      postedBy: 'Village Chairman',
      contact: '0756123456'
    },
    {
      id: 2,
      title: 'Water Supply Interruption Notice',
      category: 'Utilities',
      priority: 'high',
      date: '2026-12-14',
      content: 'The village water supply will be temporarily interrupted on December 18th from 8:00 AM to 2:00 PM for maintenance work on the main pipeline. Please store water in advance.',
      postedBy: 'Water Committee',
      contact: '0772987654'
    },
    {
      id: 3,
      title: 'Youth Football Tournament Registration',
      category: 'Sports',
      priority: 'medium',
      date: '2026-12-13',
      content: 'Registration is now open for the annual youth football tournament scheduled for December 22nd. Teams must register by December 19th. Registration fee: 20,000 UGX per team.',
      postedBy: 'Youth Club',
      contact: '0701234567'
    },
    {
      id: 4,
      title: 'Women\'s SACCO Loan Applications',
      category: 'Finance',
      priority: 'medium',
      date: '2026-12-12',
      content: 'The Women\'s SACCO is accepting loan applications for the January 2027 cycle. Maximum loan amount: 2,000,000 UGX. Deadline for applications: December 25th.',
      postedBy: 'Women\'s SACCO',
      contact: '0787654321'
    },
    {
      id: 5,
      title: 'Immunization Campaign - December 20-22',
      category: 'Health',
      priority: 'high',
      date: '2026-12-11',
      content: 'Free immunization campaign for children under 5 years at Kibiri Health Center. Bring your child\'s health card. Vaccines available: Polio, Measles, DPT.',
      postedBy: 'Health Center',
      contact: '0712345678'
    },
    {
      id: 6,
      title: 'Market Day Schedule Change',
      category: 'Commerce',
      priority: 'low',
      date: '2026-12-10',
      content: 'Starting January 2027, the weekly market day will move from Monday to Wednesday to avoid conflicts with regional market schedules.',
      postedBy: 'Market Committee',
      contact: '0765432109'
    }
  ]);

  const getPriorityColor = (priority) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    };
    return colors[priority] || '#6b7280';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Government: '🏛️',
      Utilities: '💧',
      Sports: '⚽',
      Finance: '💰',
      Health: '🏥',
      Commerce: '🛒',
      Education: '🎓',
      Social: '👥'
    };
    return icons[category] || '📢';
  };

  return (
    <div className="notices-page">
      <div className="notices-header">
        <h1>Public Notices</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Post Notice
        </button>
      </div>

      <div className="notices-filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Government</button>
        <button className="filter-btn">Health</button>
        <button className="filter-btn">Finance</button>
        <button className="filter-btn">Sports</button>
      </div>

      <div className="notices-list">
        {notices.map(notice => (
          <div key={notice.id} className="notice-card">
            <div className="notice-header">
              <div className="notice-meta">
                <span className="category-icon">{getCategoryIcon(notice.category)}</span>
                <span className="category-name">{notice.category}</span>
              </div>
              
              <div 
                className="priority-badge"
                style={{ backgroundColor: getPriorityColor(notice.priority) }}
              >
                {notice.priority === 'high' && '🔴'} 
                {notice.priority === 'medium' && '🟡'} 
                {notice.priority === 'low' && '🟢'} 
                {notice.priority.toUpperCase()}
              </div>
            </div>

            <h3 className="notice-title">{notice.title}</h3>
            
            <div className="notice-info">
              <div className="info-item">
                <span className="icon">📅</span>
                <span>{new Date(notice.date).toLocaleDateString('en-UG')}</span>
              </div>
              
              <div className="info-item">
                <span className="icon">👤</span>
                <span>{notice.postedBy}</span>
              </div>
            </div>

            <p className="notice-content">{notice.content}</p>

            <div className="notice-footer">
              <a href={`tel:${notice.contact}`} className="btn-contact-notice">
                📞 Contact
              </a>
              <button className="btn-share">
                🔗 Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;
