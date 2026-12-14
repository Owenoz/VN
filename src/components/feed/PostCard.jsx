import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, MoreVertical, Trash2, Flag } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import { formatTimeAgo } from '../../utils/dateUtils';
import './PostCard.css';

const PostCard = ({ post, onUpdate, onDelete }) => {
  const { user, profile } = useAuth();
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes_count || 0);
  const [showMenu, setShowMenu] = useState(false);

  const isOwnPost = user?.id === post.user_id;

  const handleLike = async () => {
    if (!user) return;

    try {
      if (liked) {
        // Unlike
        await supabase
          .from('post_likes')
          .delete()
          .eq('post_id', post.id)
          .eq('user_id', user.id);
        
        setLiked(false);
        setLikesCount(prev => prev - 1);
      } else {
        // Like
        await supabase
          .from('post_likes')
          .insert([
            {
              post_id: post.id,
              user_id: user.id
            }
          ]);
        
        setLiked(true);
        setLikesCount(prev => prev + 1);
      }

      // Update post likes count
      await supabase
        .from('posts')
        .update({ likes_count: liked ? likesCount - 1 : likesCount + 1 })
        .eq('id', post.id);

    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', post.id);

      if (error) throw error;

      if (onDelete) {
        onDelete(post.id);
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <Link to={`/profile/${post.profiles?.id}`} className="post-author">
          <div className="author-avatar">
            {post.profiles?.avatar_url ? (
              <img src={post.profiles.avatar_url} alt={post.profiles.full_name} />
            ) : (
              <div className="avatar-placeholder">
                {post.profiles?.full_name?.charAt(0) || 'U'}
              </div>
            )}
          </div>
          <div className="author-info">
            <div className="author-name">
              {post.profiles?.full_name || 'Unknown User'}
              {post.profiles?.verified && (
                <span className="verified-badge">✓</span>
              )}
            </div>
            <div className="post-time">
              {formatTimeAgo(post.created_at)}
            </div>
          </div>
        </Link>

        <div className="post-menu">
          <button 
            className="menu-btn"
            onClick={() => setShowMenu(!showMenu)}
          >
            <MoreVertical size={20} />
          </button>
          {showMenu && (
            <div className="menu-dropdown">
              {isOwnPost ? (
                <button onClick={handleDelete} className="menu-item danger">
                  <Trash2 size={16} />
                  Delete Post
                </button>
              ) : (
                <button className="menu-item">
                  <Flag size={16} />
                  Report Post
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      {post.images && post.images.length > 0 && (
        <div className="post-images">
          {post.images.map((image, index) => (
            <img key={index} src={image} alt="" />
          ))}
        </div>
      )}

      <div className="post-stats">
        <span>{likesCount} {likesCount === 1 ? 'like' : 'likes'}</span>
        <span>{post.comments_count || 0} {post.comments_count === 1 ? 'comment' : 'comments'}</span>
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn ${liked ? 'active' : ''}`}
          onClick={handleLike}
        >
          <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
          Like
        </button>
        <button className="action-btn">
          <MessageCircle size={20} />
          Comment
        </button>
        <button className="action-btn">
          <Share2 size={20} />
          Share
        </button>
      </div>
    </div>
  );
};

export default PostCard;
