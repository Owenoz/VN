import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Calendar, Edit, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../config/supabase';
import Button from '../components/common/Button';
import PostCard from '../components/feed/PostCard';
import { formatDate } from '../utils/dateUtils';
import './Profile.css';

const Profile = () => {
  const { userId } = useParams();
  const { user, profile: currentUserProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('posts');

  const isOwnProfile = !userId || userId === user?.id;

  useEffect(() => {
    fetchProfile();
    fetchPosts();
  }, [userId, user]);

  const fetchProfile = async () => {
    try {
      const profileId = userId || user?.id;
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      const profileId = userId || user?.id;
      
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            username,
            avatar_url,
            verified
          )
        `)
        .eq('user_id', profileId)
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const displayProfile = profile || currentUserProfile;

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading-state">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-cover"></div>
        
        <div className="profile-info">
          <div className="profile-avatar">
            {displayProfile?.avatar_url ? (
              <img src={displayProfile.avatar_url} alt={displayProfile.full_name} />
            ) : (
              <div className="avatar-placeholder">
                {displayProfile?.full_name?.charAt(0) || 'U'}
              </div>
            )}
          </div>

          <div className="profile-details">
            <div className="profile-name-row">
              <h1 className="profile-name">{displayProfile?.full_name || 'Unknown User'}</h1>
              {displayProfile?.verified && (
                <CheckCircle size={24} className="verified-icon" />
              )}
            </div>
            
            {displayProfile?.username && (
              <p className="profile-username">@{displayProfile.username}</p>
            )}

            {displayProfile?.bio && (
              <p className="profile-bio">{displayProfile.bio}</p>
            )}

            <div className="profile-meta">
              {displayProfile?.village && (
                <span className="meta-item">
                  <MapPin size={16} />
                  {displayProfile.village}
                </span>
              )}
              {displayProfile?.created_at && (
                <span className="meta-item">
                  <Calendar size={16} />
                  Joined {formatDate(displayProfile.created_at)}
                </span>
              )}
            </div>

            {isOwnProfile && (
              <div className="profile-actions">
                <Button variant="outline" icon={<Edit size={18} />}>
                  Edit Profile
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          Posts
        </button>
        <button
          className={`tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
          onClick={() => setActiveTab('listings')}
        >
          Listings
        </button>
        <button
          className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          About
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'posts' && (
          <div className="posts-list">
            {posts.length === 0 ? (
              <div className="empty-state">
                <p>No posts yet</p>
              </div>
            ) : (
              posts.map(post => <PostCard key={post.id} post={post} />)
            )}
          </div>
        )}

        {activeTab === 'listings' && (
          <div className="empty-state">
            <p>No marketplace listings</p>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="about-section">
            <h3>About</h3>
            <div className="about-details">
              <div className="detail-row">
                <span className="detail-label">Role:</span>
                <span className="detail-value">{displayProfile?.role || 'Resident'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Village:</span>
                <span className="detail-value">{displayProfile?.village || 'Not set'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className="detail-value">
                  {displayProfile?.verified ? 'Verified Resident' : 'Resident'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
