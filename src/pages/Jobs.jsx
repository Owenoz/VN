import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Briefcase, MapPin, Clock, DollarSign, Calendar, Users, TrendingUp, ChevronRight } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import { formatTimeAgo } from '../utils/dateUtils';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Jobs.css';

function Jobs() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const jobTypes = [
    { id: 'all', label: 'All Types' },
    { id: 'full-time', label: 'Full Time' },
    { id: 'part-time', label: 'Part Time' },
    { id: 'contract', label: 'Contract' },
    { id: 'temporary', label: 'Temporary' }
  ];

  const categories = [
    { id: 'all', label: 'All Categories', icon: Briefcase },
    { id: 'agriculture', label: 'Agriculture', icon: TrendingUp },
    { id: 'retail', label: 'Retail', icon: Briefcase },
    { id: 'services', label: 'Services', icon: Users },
    { id: 'construction', label: 'Construction', icon: Briefcase },
    { id: 'healthcare', label: 'Healthcare', icon: Users },
    { id: 'education', label: 'Education', icon: Briefcase }
  ];

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select(`
          *,
          business:businesses(name, logo_url),
          poster:profiles(full_name, avatar_url)
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || job.job_type === selectedType;
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const getJobTypeColor = (type) => {
    const colors = {
      'full-time': 'primary',
      'part-time': 'secondary',
      'contract': 'warning',
      'temporary': 'info'
    };
    return colors[type] || 'primary';
  };

  return (
    <div className="jobs-page">
      {/* Hero Section */}
      <section className="jobs-hero">
        <div className="hero-content">
          <h1>Job Board</h1>
          <p>Find local employment opportunities in your community</p>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <Briefcase className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{jobs.filter(j => j.status === 'active').length}</div>
              <div className="stat-label">Active Jobs</div>
            </div>
          </div>
          <div className="stat-item">
            <Users className="stat-icon" />
            <div className="stat-info">
              <div className="stat-value">{jobs.reduce((sum, j) => sum + (j.applications_count || 0), 0)}</div>
              <div className="stat-label">Applications</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="jobs-filters">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-row">
          <div className="type-filters">
            {jobTypes.map(type => (
              <button
                key={type.id}
                className={`type-btn ${selectedType === type.id ? 'active' : ''}`}
                onClick={() => setSelectedType(type.id)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="category-filters">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <Icon size={18} />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Jobs List */}
      <section className="jobs-list">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading jobs...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="empty-state">
            <Briefcase size={64} />
            <h3>No Jobs Found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredJobs.map(job => (
            <Card key={job.id} className="job-card">
              <div className="job-header">
                <div className="job-company">
                  {job.business?.logo_url ? (
                    <img src={job.business.logo_url} alt={job.company_name} className="company-logo" />
                  ) : (
                    <div className="company-logo-placeholder">
                      <Briefcase size={24} />
                    </div>
                  )}
                  <div className="job-title-section">
                    <h3>{job.title}</h3>
                    <div className="company-name">{job.company_name || job.business?.name}</div>
                  </div>
                </div>
                <span className={`job-type-badge ${getJobTypeColor(job.job_type)}`}>
                  {job.job_type}
                </span>
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-details">
                <div className="detail-item">
                  <MapPin size={16} />
                  <span>{job.location}</span>
                </div>
                {job.salary_min && job.salary_max && (
                  <div className="detail-item">
                    <DollarSign size={16} />
                    <span>{job.salary_min.toLocaleString()} - {job.salary_max.toLocaleString()} UGX</span>
                  </div>
                )}
                <div className="detail-item">
                  <Calendar size={16} />
                  <span>Posted {formatTimeAgo(job.created_at)}</span>
                </div>
                {job.deadline && (
                  <div className="detail-item deadline">
                    <Clock size={16} />
                    <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              {job.requirements && job.requirements.length > 0 && (
                <div className="job-requirements">
                  <strong>Requirements:</strong>
                  <ul>
                    {job.requirements.slice(0, 3).map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                  {job.requirements.length > 3 && (
                    <span className="more-requirements">+{job.requirements.length - 3} more requirements</span>
                  )}
                </div>
              )}

              <div className="job-actions">
                <Button
                  variant="primary"
                  onClick={() => navigate(`/jobs/${job.id}/apply`)}
                  disabled={!user}
                >
                  Apply Now
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  View Details
                  <ChevronRight size={16} />
                </Button>
              </div>

              {job.applications_count > 0 && (
                <div className="applications-count">
                  <Users size={14} />
                  <span>{job.applications_count} applications</span>
                </div>
              )}
            </Card>
          ))
        )}
      </section>

      {/* CTA Section */}
      <section className="jobs-cta">
        <Card className="cta-card">
          <Briefcase size={48} />
          <h2>Post a Job</h2>
          <p>Looking to hire? Post your job opening and reach qualified candidates in the community.</p>
          <Button onClick={() => navigate('/jobs/post')}>
            Post Job Opening
          </Button>
        </Card>
      </section>
    </div>
  );
}

export default Jobs;
