import { useState } from 'react';
import { Phone, Mail, MapPin, Award, Calendar } from 'lucide-react';
import './VillageLeaders.css';

const VillageLeaders = () => {
  const [leaders] = useState([
    {
      id: 1,
      name: 'Mzee Ssemakula Joseph',
      position: 'Village Chairman (LC1)',
      photo: null,
      phone: '0756123456',
      email: 'chairman@kibiri.ug',
      location: 'Central Zone',
      yearsInOffice: 3,
      responsibilities: [
        'Overall village leadership and coordination',
        'Presiding over village meetings',
        'Conflict resolution',
        'Liaison with sub-county administration'
      ],
      achievements: [
        'Secured funding for village road construction',
        'Established community water project',
        'Improved village security through neighborhood watch'
      ],
      officeHours: 'Monday - Friday: 2PM - 5PM',
      bio: 'A retired civil servant with 35 years of experience, Mzee Ssemakula has been serving Kibiri village with dedication and integrity.'
    },
    {
      id: 2,
      name: 'Mama Nakato Grace',
      position: 'Vice Chairperson',
      photo: null,
      phone: '0772987654',
      email: 'vicechairperson@kibiri.ug',
      location: 'Eastern Zone',
      yearsInOffice: 3,
      responsibilities: [
        'Assists the Chairman in all duties',
        'Women affairs and empowerment',
        'Youth programs coordination',
        'Social welfare initiatives'
      ],
      achievements: [
        'Started Women\'s SACCO with 150 members',
        'Organized youth skills training programs',
        'Led sanitation and hygiene campaigns'
      ],
      officeHours: 'Tuesday & Thursday: 3PM - 6PM',
      bio: 'A passionate community leader and entrepreneur, Mama Grace champions women empowerment and youth development.'
    },
    {
      id: 3,
      name: 'Mr. Mukasa David',
      position: 'General Secretary',
      photo: null,
      phone: '0701234567',
      email: 'secretary@kibiri.ug',
      location: 'Western Zone',
      yearsInOffice: 2,
      responsibilities: [
        'Record keeping and documentation',
        'Communication and correspondence',
        'Meeting minutes and reports',
        'Village records management'
      ],
      achievements: [
        'Digitized village records',
        'Implemented Kibiri Connect platform',
        'Improved communication systems'
      ],
      officeHours: 'Monday - Friday: 9AM - 12PM',
      bio: 'A trained accountant and IT enthusiast, Mr. Mukasa brings modern management practices to village administration.'
    },
    {
      id: 4,
      name: 'Mrs. Nambi Sarah',
      position: 'Treasurer',
      photo: null,
      phone: '0787654321',
      email: 'treasurer@kibiri.ug',
      location: 'Northern Zone',
      yearsInOffice: 2,
      responsibilities: [
        'Financial management and accounting',
        'Budget preparation and monitoring',
        'Revenue collection',
        'Financial reporting'
      ],
      achievements: [
        'Transparent financial reporting system',
        'Increased village revenue by 40%',
        'Established emergency fund'
      ],
      officeHours: 'Wednesday & Friday: 2PM - 5PM',
      bio: 'With a background in banking, Mrs. Nambi ensures transparent and accountable financial management.'
    },
    {
      id: 5,
      name: 'Mr. Kato Patrick',
      position: 'Defense Secretary',
      photo: null,
      phone: '0712345678',
      email: 'defense@kibiri.ug',
      location: 'Central Zone',
      yearsInOffice: 1,
      responsibilities: [
        'Village security coordination',
        'Crime prevention and reporting',
        'Neighborhood watch programs',
        'Liaison with police'
      ],
      achievements: [
        'Reduced crime rate by 60%',
        'Organized community policing',
        'Installed street lights in key areas'
      ],
      officeHours: 'Available 24/7 for emergencies',
      bio: 'A retired police officer, Mr. Kato brings professional security expertise to protect our community.'
    },
    {
      id: 6,
      name: 'Teacher Nsubuga James',
      position: 'Education Secretary',
      photo: null,
      phone: '0765432109',
      email: 'education@kibiri.ug',
      location: 'Eastern Zone',
      yearsInOffice: 2,
      responsibilities: [
        'Education affairs coordination',
        'School-community liaison',
        'Adult literacy programs',
        'Education advocacy'
      ],
      achievements: [
        'Started community library',
        'Increased school enrollment by 30%',
        'Secured scholarships for 20 students'
      ],
      officeHours: 'Saturday: 10AM - 2PM',
      bio: 'A primary school teacher with 15 years experience, passionate about education for all children.'
    }
  ]);

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="village-leaders-page">
      <div className="leaders-header">
        <div className="header-content">
          <h1>Village Leadership</h1>
          <p className="header-subtitle">
            Meet the elected leaders serving Kibiri Village
          </p>
        </div>
      </div>

      <div className="leaders-banner">
        <div className="banner-icon">🏛️</div>
        <div className="banner-content">
          <h3>Serving Our Community</h3>
          <p>
            Our village leaders are elected representatives committed to the development
            and welfare of Kibiri. They are available to listen to your concerns and work
            together for a better community.
          </p>
        </div>
      </div>

      <div className="leaders-grid">
        {leaders.map((leader, index) => (
          <div key={leader.id} className={`leader-card ${index === 0 ? 'chairman' : ''}`}>
            {index === 0 && (
              <div className="chairman-badge">
                <Award size={16} />
                <span>Chairman</span>
              </div>
            )}

            <div className="leader-header">
              <div className="leader-photo">
                {leader.photo ? (
                  <img src={leader.photo} alt={leader.name} />
                ) : (
                  <div className="photo-placeholder">
                    {getInitials(leader.name)}
                  </div>
                )}
              </div>

              <div className="leader-title">
                <h3 className="leader-name">{leader.name}</h3>
                <p className="leader-position">{leader.position}</p>
                <div className="leader-tenure">
                  <Calendar size={14} />
                  <span>{leader.yearsInOffice} years in office</span>
                </div>
              </div>
            </div>

            <div className="leader-bio">
              <p>{leader.bio}</p>
            </div>

            <div className="leader-contact">
              <h4>Contact Information</h4>
              <div className="contact-items">
                <a href={`tel:${leader.phone}`} className="contact-item">
                  <Phone size={16} />
                  <span>{leader.phone}</span>
                </a>
                <a href={`mailto:${leader.email}`} className="contact-item">
                  <Mail size={16} />
                  <span>{leader.email}</span>
                </a>
                <div className="contact-item">
                  <MapPin size={16} />
                  <span>{leader.location}</span>
                </div>
              </div>
              <div className="office-hours">
                <strong>Office Hours:</strong> {leader.officeHours}
              </div>
            </div>

            <div className="leader-section">
              <h4>Responsibilities</h4>
              <ul className="responsibility-list">
                {leader.responsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>

            <div className="leader-section">
              <h4>Key Achievements</h4>
              <ul className="achievement-list">
                {leader.achievements.map((achievement, idx) => (
                  <li key={idx}>✓ {achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="contact-info-box">
        <h3>How to Reach the Leadership</h3>
        <p>
          Village council meetings are held every last Saturday of the month at 2:00 PM
          at the Community Hall. All residents are welcome to attend and raise concerns.
        </p>
        <p>
          For urgent matters, contact the Chairman or Defense Secretary directly. For
          administrative matters, reach the General Secretary during office hours.
        </p>
      </div>
    </div>
  );
};

export default VillageLeaders;
