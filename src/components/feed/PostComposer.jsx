import { useState } from 'react';
import { Image, Smile, MapPin, Send } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../config/supabase';
import Button from '../common/Button';
import './PostComposer.css';

const PostComposer = ({ onPostCreated }) => {
  const { user, profile } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Please write something');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Get the default Kibiri village if user doesn't have village_id
      let villageId = profile?.village_id;
      
      if (!villageId) {
        const { data: kibiriVillage } = await supabase
          .from('villages')
          .select('id')
          .eq('slug', 'kibiri')
          .single();
        
        villageId = kibiriVillage?.id;
      }

      const { data, error } = await supabase
        .from('posts')
        .insert([
          {
            user_id: user.id,
            village_id: villageId,
            content: content.trim(),
            post_type: 'regular',
            visibility: 'public',
            status: 'published'
          }
        ])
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
        .single();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      setContent('');
      if (onPostCreated) {
        onPostCreated(data);
      }
    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.message || 'Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-composer">
      <div className="composer-header">
        <div className="composer-avatar">
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt={profile.full_name} />
          ) : (
            <div className="avatar-placeholder">
              {profile?.full_name?.charAt(0) || 'U'}
            </div>
          )}
        </div>
        <div className="composer-input-wrapper">
          <textarea
            className="composer-input"
            placeholder={`What's happening in ${profile?.village || 'your village'}, ${profile?.full_name?.split(' ')[0] || 'friend'}?`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
          />
        </div>
      </div>

      {error && <div className="composer-error">{error}</div>}

      <div className="composer-actions">
        <div className="composer-tools">
          <button className="tool-btn" title="Add photo" disabled>
            <Image size={20} />
          </button>
          <button className="tool-btn" title="Add emoji" disabled>
            <Smile size={20} />
          </button>
          <button className="tool-btn" title="Add location" disabled>
            <MapPin size={20} />
          </button>
        </div>
        <Button 
          onClick={handleSubmit} 
          loading={loading}
          disabled={!content.trim()}
          icon={<Send size={18} />}
        >
          Post
        </Button>
      </div>
    </div>
  );
};

export default PostComposer;
