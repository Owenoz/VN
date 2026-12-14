import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../config/supabase';
import PostComposer from '../components/feed/PostComposer';
import PostCard from '../components/feed/PostCard';
import FeedFilters from '../components/feed/FeedFilters';
import { FEED_FILTERS } from '../config/constants';
import './Home.css';

const Home = () => {
  const { profile } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState(FEED_FILTERS.FOR_YOU);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, [activeFilter, profile]);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      let query = supabase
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
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .limit(20);

      // Apply filters
      if (activeFilter === FEED_FILTERS.MY_VILLAGE && profile?.village_id) {
        query = query.eq('village_id', profile.village_id);
      } else if (activeFilter === FEED_FILTERS.ANNOUNCEMENTS) {
        query = query.eq('post_type', 'announcement');
      }

      const { data, error } = await query;

      if (error) throw error;

      setPosts(data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  const handlePostUpdate = (updatedPost) => {
    setPosts(posts.map(post => 
      post.id === updatedPost.id ? updatedPost : post
    ));
  };

  const handlePostDelete = (postId) => {
    setPosts(posts.filter(post => post.id !== postId));
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title">Community Feed</h1>
        <p className="home-subtitle">Stay connected with {profile?.village || 'your village'}</p>
      </div>

      <PostComposer onPostCreated={handlePostCreated} />

      <FeedFilters 
        activeFilter={activeFilter} 
        onFilterChange={setActiveFilter}
      />

      <div className="posts-container">
        {loading && !refreshing ? (
          <div className="loading-state">
            <div className="skeleton-post"></div>
            <div className="skeleton-post"></div>
            <div className="skeleton-post"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No posts yet</h3>
            <p>Be the first to share something with your community!</p>
          </div>
        ) : (
          posts.map(post => (
            <PostCard 
              key={post.id} 
              post={post}
              onUpdate={handlePostUpdate}
              onDelete={handlePostDelete}
            />
          ))
        )}
      </div>

      {!loading && posts.length > 0 && (
        <div className="load-more">
          <button className="load-more-btn" onClick={handleRefresh}>
            {refreshing ? 'Refreshing...' : 'Refresh Feed'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
