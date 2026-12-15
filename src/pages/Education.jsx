import { useState } from 'react';
import './Education.css';

const Education = () => {
  const [schools] = useState([
    {
      id: 1,
      name: 'Kibiri Primary School',
      type: 'Primary School',
      level: 'P.1 - P.7',
      students: 450,
      teachers: 12,
      headteacher: 'Mr. Mukasa James',
      contact: '0756123456',
      fees: 'Government-aided (Free)',
      programs: ['Day School', 'School Feeding', 'Sports & Games']
    },
    {
      id: 2,
      name: 'St. Mary\'s Secondary School',
      type: 'Secondary School',
      level: 'S.1 - S.6',
      students: 320,
      teachers: 18,
      headteacher: 'Mrs. Nambi Sarah',
      contact: '0772987654',
      fees: '350,000 UGX per term',
      programs: ['Boarding & Day', 'Science Lab', 'Computer Lab', 'Library']
    },
    {
      id: 3,
      name: 'Kibiri Vocational Training Center',
      type: 'Vocational Training',
      level: 'Certificate & Diploma',
      students: 85,
      teachers: 6,
      headteacher: 'Mr. Kato David',
      contact: '0701234567',
      fees: 'Varies by course',
      programs: ['Tailoring', 'Carpentry', 'Welding', 'Computer Skills']
    },
    {
      id: 4,
      name: 'Little Angels Nursery School',
      type: 'Nursery School',
      level: 'Baby - Top Class',
      students: 65,
      teachers: 5,
      headteacher: 'Teacher Grace',
      contact: '0787654321',
      fees: '80,000 UGX per term',
      programs: ['Day Care', 'Pre-Primary', 'Meals Provided']
    }
  ]);

  const [scholarships] = useState([
    {
      title: 'Girls Education Bursary',
      organization: 'Village Council',
      eligibility: 'Girls from vulnerable families',
      deadline: '2027-01-31'
    },
    {
      title: 'Orphans & Vulnerable Children Fund',
      organization: 'District Education Office',
      eligibility: 'OVCs in primary & secondary',
      deadline: '2026-12-30'
    }
  ]);

  return (
    <div className="education-page">
      <div className="education-header">
        <h1>Education Directory</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Add Institution
        </button>
      </div>

      <div className="scholarships-banner">
        <h3>🎓 Available Scholarships & Bursaries</h3>
        <div className="scholarships-list">
          {scholarships.map((scholarship, idx) => (
            <div key={idx} className="scholarship-item">
              <div>
                <div className="scholarship-title">{scholarship.title}</div>
                <div className="scholarship-org">{scholarship.organization}</div>
                <div className="scholarship-eligibility">📋 {scholarship.eligibility}</div>
              </div>
              <div className="scholarship-deadline">
                Deadline: {new Date(scholarship.deadline).toLocaleDateString('en-UG')}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="schools-grid">
        {schools.map(school => (
          <div key={school.id} className="school-card">
            <div className="school-type-badge">{school.type}</div>
            
            <h3 className="school-name">{school.name}</h3>
            <div className="school-level">{school.level}</div>
            
            <div className="school-stats">
              <div className="stat-item">
                <span className="stat-icon">👨‍🎓</span>
                <div>
                  <div className="stat-value">{school.students}</div>
                  <div className="stat-label">Students</div>
                </div>
              </div>
              
              <div className="stat-item">
                <span className="stat-icon">👨‍🏫</span>
                <div>
                  <div className="stat-value">{school.teachers}</div>
                  <div className="stat-label">Teachers</div>
                </div>
              </div>
            </div>

            <div className="school-info">
              <div className="info-row">
                <span className="icon">👤</span>
                <span><strong>Head:</strong> {school.headteacher}</span>
              </div>
              
              <div className="info-row">
                <span className="icon">💰</span>
                <span><strong>Fees:</strong> {school.fees}</span>
              </div>
            </div>

            <div className="programs-section">
              <h4>Programs & Facilities:</h4>
              <div className="programs-list">
                {school.programs.map((program, idx) => (
                  <span key={idx} className="program-tag">✓ {program}</span>
                ))}
              </div>
            </div>

            <a href={`tel:${school.contact}`} className="btn-contact-school">
              📞 Contact School
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
