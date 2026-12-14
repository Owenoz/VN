import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Flag, Eye, Trash2, CheckCircle, XCircle, 
  AlertTriangle, MessageSquare, ShoppingBag, User 
} from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { formatTimeAgo } from '../../utils/dateUtils';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import './ContentModeration.css';

function ContentModeration() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('pending');
  const [processing, setProcessing] = useState(null);

  const statusOptions = [
    { value: 'pending', label: 'Pending', icon: AlertTriangle },
    { value: 'reviewed', label: 'Reviewed', icon: Eye },
    { value: 'approved', label: 'Approved', icon: CheckCircle },
    { value: 'removed', label: 'Removed', icon: Trash2 }
  ];

  useEffect(() => {
    if (profile && profile.role !== 'admin' && profile.role !== 'moderator') {
      navigate('/');
      return;
    }

    if (user) {
      fetchReports();
    }
  }, [user, profile, selectedStatus]);

  const fetchReports = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('content_reports')
        .select(`
          *,
          reporter:profiles!content_reports_reporter_id_fkey(full_name, avatar_url),
          reported_user:profiles!content_reports_reported_user_id_fkey(full_name, avatar_url)
        `)
        .eq('status', selectedStatus)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReports(data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (reportId, contentType, contentId) => {
    try {
      setProcessing(reportId);

      // Update report status
      const { error: reportError } = await supabase
        .from('content_reports')
        .update({ 
          status: 'approved',
          reviewed_at: new Date().toISOString(),
          reviewed_by: user.id
        })
        .eq('id', reportId);

      if (reportError) throw reportError;

      // Refresh reports
      await fetchReports();
    } catch (error) {
      console.error('Error approving report:', error);
      alert('Failed to approve report');
    } finally {
      setProcessing(null);
    }
  };

  const handleRemove = async (reportId, contentType, contentId) => {
    if (!confirm('Are you sure you want to remove this content? This action cannot be undone.')) {
      return;
    }

    try {
      setProcessing(reportId);

      // Delete the content based on type
      let deleteError;
      switch (contentType) {
        case 'post':
          ({ error: deleteError } = await supabase
            .from('posts')
            .delete()
            .eq('id', contentId));
          break;
        case 'product':
          ({ error: deleteError } = await supabase
            .from('marketplace_products')
            .delete()
            .eq('id', contentId));
          break;
        case 'comment':
          ({ error: deleteError } = await supabase
            .from('post_comments')
            .delete()
            .eq('id', contentId));
          break;
      }

      if (deleteError) throw deleteError;

      // Update report status
      const { error: reportError } = await supabase
        .from('content_reports')
        .update({ 
          status: 'removed',
          reviewed_at: new Date().toISOString(),
          reviewed_by: user.id
        })
        .eq('id', reportId);

      if (reportError) throw reportError;

      // Refresh reports
      await fetchReports();
    } catch (error) {
      console.error('Error removing content:', error);
      alert('Failed to remove content');
    } finally {
      setProcessing(null);
    }
  };

  const getContentIcon = (type) => {
    switch (type) {
      case 'post':
        return MessageSquare;
      case 'product':
        return ShoppingBag;
      case 'comment':
        return MessageSquare;
      case 'user':
        return User;
      default:
        return Flag;
    }
  };

  const getReasonBadgeColor = (reason) => {
    const colors = {
      spam: 'warning',
      inappropriate: 'error',
      harassment: 'error',
      fake: 'warning',
      other: 'info'
    };
    return colors[reason] || 'info';
  };

  return (
    <div className="content-moderation-page">
      {/* Header */}
      <div className="moderation-header">
        <button className="back-btn" onClick={() => navigate('/admin')}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-content">
          <Flag size={28} />
          <div>
            <h1>Content Moderation</h1>
            <p>Review and manage reported content</p>
          </div>
        </div>
      </div>

      {/* Status Filters */}
      <div className="status-filters">
        {statusOptions.map(option => {
          const Icon = option.icon;
          return (
            <button
              key={option.value}
              className={`status-btn ${selectedStatus === option.value ? 'active' : ''}`}
              onClick={() => setSelectedStatus(option.value)}
            >
              <Icon size={18} />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* Reports List */}
      <div className="reports-list">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading reports...</p>
          </div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            <Flag size={64} />
            <h3>No {selectedStatus} Reports</h3>
            <p>There are no reports with this status</p>
          </div>
        ) : (
          reports.map(report => {
            const ContentIcon = getContentIcon(report.content_type);
            const isProcessing = processing === report.id;

            return (
              <Card key={report.id} className="report-card">
                <div className="report-header">
                  <div className="report-type">
                    <ContentIcon size={20} />
                    <span>{report.content_type}</span>
                  </div>
                  <span className={`reason-badge ${getReasonBadgeColor(report.reason)}`}>
                    {report.reason}
                  </span>
                </div>

                <div className="report-content">
                  <div className="reporter-info">
                    <div className="user-avatar">
                      {report.reporter?.avatar_url ? (
                        <img src={report.reporter.avatar_url} alt={report.reporter.full_name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {report.reporter?.full_name?.charAt(0) || 'U'}
                        </div>
                      )}
                    </div>
                    <div className="user-details">
                      <strong>{report.reporter?.full_name}</strong>
                      <span>reported</span>
                      <strong>{report.reported_user?.full_name}</strong>
                    </div>
                  </div>

                  {report.description && (
                    <p className="report-description">{report.description}</p>
                  )}

                  {report.content_preview && (
                    <div className="content-preview">
                      <strong>Content:</strong>
                      <p>{report.content_preview}</p>
                    </div>
                  )}

                  <div className="report-meta">
                    <span>Reported {formatTimeAgo(report.created_at)}</span>
                  </div>
                </div>

                {selectedStatus === 'pending' && (
                  <div className="report-actions">
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => handleApprove(report.id, report.content_type, report.content_id)}
                      disabled={isProcessing}
                    >
                      <CheckCircle size={16} />
                      Approve (Keep Content)
                    </Button>
                    <Button
                      variant="danger"
                      size="small"
                      onClick={() => handleRemove(report.id, report.content_type, report.content_id)}
                      disabled={isProcessing}
                    >
                      <Trash2 size={16} />
                      Remove Content
                    </Button>
                  </div>
                )}

                {report.reviewed_at && (
                  <div className="review-info">
                    <Eye size={14} />
                    <span>Reviewed {formatTimeAgo(report.reviewed_at)}</span>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

export default ContentModeration;
