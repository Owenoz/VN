import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, MessageSquare, ShoppingBag, AlertTriangle, TrendingUp, 
  Eye, Flag, CheckCircle, XCircle, Shield, Activity 
} from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuth } from '../../contexts/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalPosts: 0,
    totalProducts: 0,
    pendingReports: 0,
    todayUsers: 0,
    todayPosts: 0,
    todayProducts: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Check if user is admin
    if (profile && profile.role !== 'admin' && profile.role !== 'moderator') {
      navigate('/');
      return;
    }
    
    if (user) {
      fetchDashboardData();
    }
  }, [user, profile]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch total users
      const { count: totalUsers } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });

      // Fetch active users (last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const { count: activeUsers } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .gte('last_seen_at', sevenDaysAgo.toISOString());

      // Fetch today's new users
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const { count: todayUsers } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', today.toISOString());

      // Fetch total posts
      const { count: totalPosts } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true });

      // Fetch today's posts
      const { count: todayPosts } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', today.toISOString());

      // Fetch total marketplace products
      const { count: totalProducts } = await supabase
        .from('marketplace_products')
        .select('*', { count: 'exact', head: true });

      // Fetch today's products
      const { count: todayProducts } = await supabase
        .from('marketplace_products')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', today.toISOString());

      // Fetch pending reports
      const { count: pendingReports } = await supabase
        .from('content_reports')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      // Fetch recent activity
      const { data: recentPosts } = await supabase
        .from('posts')
        .select('id, content, created_at, author:profiles(full_name)')
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        totalUsers: totalUsers || 0,
        activeUsers: activeUsers || 0,
        totalPosts: totalPosts || 0,
        totalProducts: totalProducts || 0,
        pendingReports: pendingReports || 0,
        todayUsers: todayUsers || 0,
        todayPosts: todayPosts || 0,
        todayProducts: todayProducts || 0
      });

      setRecentActivity(recentPosts || []);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div className="header-content">
          <Shield size={32} className="admin-icon" />
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage and monitor Village Connect</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-icon users">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
            <div className="stat-change positive">+{stats.todayUsers} today</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon activity">
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.activeUsers}</div>
            <div className="stat-label">Active Users</div>
            <div className="stat-sublabel">Last 7 days</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon posts">
            <MessageSquare size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalPosts}</div>
            <div className="stat-label">Total Posts</div>
            <div className="stat-change positive">+{stats.todayPosts} today</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon products">
            <ShoppingBag size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalProducts}</div>
            <div className="stat-label">Marketplace Items</div>
            <div className="stat-change positive">+{stats.todayProducts} today</div>
          </div>
        </Card>

        <Card className="stat-card alert">
          <div className="stat-icon reports">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pendingReports}</div>
            <div className="stat-label">Pending Reports</div>
            <Button 
              size="small" 
              variant="outline"
              onClick={() => navigate('/admin/reports')}
            >
              Review
            </Button>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <section className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions-grid">
          <Card 
            className="action-card"
            onClick={() => navigate('/admin/users')}
          >
            <Users size={32} />
            <h3>User Management</h3>
            <p>Manage users, roles, and permissions</p>
          </Card>

          <Card 
            className="action-card"
            onClick={() => navigate('/admin/content')}
          >
            <Eye size={32} />
            <h3>Content Moderation</h3>
            <p>Review and moderate user content</p>
          </Card>

          <Card 
            className="action-card"
            onClick={() => navigate('/admin/reports')}
          >
            <Flag size={32} />
            <h3>Reports</h3>
            <p>Handle user reports and complaints</p>
          </Card>

          <Card 
            className="action-card"
            onClick={() => navigate('/admin/analytics')}
          >
            <TrendingUp size={32} />
            <h3>Analytics</h3>
            <p>View platform statistics and trends</p>
          </Card>

          <Card 
            className="action-card"
            onClick={() => navigate('/admin/emergency')}
          >
            <AlertTriangle size={32} />
            <h3>Emergency Alerts</h3>
            <p>Send urgent notifications to users</p>
          </Card>

          <Card 
            className="action-card"
            onClick={() => navigate('/admin/verification')}
          >
            <CheckCircle size={32} />
            <h3>Verifications</h3>
            <p>Review verification requests</p>
          </Card>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="recent-activity-section">
        <h2>Recent Activity</h2>
        <Card className="activity-card">
          {recentActivity.length === 0 ? (
            <div className="no-activity">
              <Activity size={48} />
              <p>No recent activity</p>
            </div>
          ) : (
            <div className="activity-list">
              {recentActivity.map((item) => (
                <div key={item.id} className="activity-item">
                  <MessageSquare size={20} />
                  <div className="activity-content">
                    <p><strong>{item.author?.full_name}</strong> posted</p>
                    <p className="activity-text">{item.content?.substring(0, 100)}...</p>
                    <span className="activity-time">
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}

export default AdminDashboard;
