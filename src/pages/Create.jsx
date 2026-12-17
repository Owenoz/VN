import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Image, MapPin, Smile } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Create.css';

const Create = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [content, setContent] = useState('');
  const [postType, setPostType] = useState('regular');
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);

  const postTypes = [
    { value: 'regular', label: 'Regular Post', emoji: '📝' },
    { value: 'announcement', label: 'Announcement', emoji: '📢' },
    { value: 'question', label: 'Question', emoji: '❓' },
    { value: 'event', label: 'Event', emoji: '📅' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      alert('Please write something!');
      return;
    }

    setLoading(true);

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
        .insert([{
          user_id: user.id,
          village_id: villageId,
          content: content.trim(),
          post_type: postType,
          images: images,
          visibility: 'public',
          status: 'published'
        }])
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

      // Success - redirect to home
      navigate('/', { state: { newPost: data } });
    } catch (error) {
      console.error('Error creating post:', error);
      alert(`Failed to create post: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...urls].slice(0, 4)); // Max 4 images
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="create-page">
      <div className="create-header">
        <button className="close-btn" onClick={() => navigate(-1)}>
          <X size={24} />
        </button>
        <h1>Create Post</h1>
        <div></div>
      </div>

      <Card className="create-card">
        <form onSubmit={handleSubmit} className="create-form">
          {/* User Info */}
          <div className="creator-info">
            <div className="creator-avatar">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt={profile.full_name} />
              ) : (
                <div className="avatar-placeholder">
                  {profile?.full_name?.charAt(0) || 'U'}
                </div>
              )}
            </div>
            <div className="creator-details">
              <div className="creator-name">{profile?.full_name || 'User'}</div>
              <select
                value={postType}
                onChange={(e) => setPostType(e.target.value)}
                className="post-type-select"
              >
                {postTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.emoji} {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Content */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening in your village, friend?"
            className="post-textarea"
            rows="6"
            maxLength="2000"
          />

          {/* Character count */}
          <div className="char-count">
            {content.length}/2000
          </div>

          {/* Image Preview */}
          {images.length > 0 && (
            <div className="image-previews">
              {images.map((img, index) => (
                <div key={index} className="image-preview">
                  <img src={img} alt={`Preview ${index + 1}`} />
                  <button
                    type="button"
                    className="remove-image"
                    onClick={() => removeImage(index)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="post-actions">
            <div className="action-buttons">
              {images.length < 4 && (
                <label className="action-btn">
                  <Image size={20} />
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
              <button type="button" className="action-btn">
                <MapPin size={20} />
              </button>
              <button type="button" className="action-btn">
                <Smile size={20} />
              </button>
            </div>

            <Button
              type="submit"
              loading={loading}
              disabled={!content.trim()}
            >
              Post
            </Button>
          </div>
        </form>
      </Card>

      <div className="create-tips">
        <h3>💡 Tips for great posts:</h3>
        <ul>
          <li>Be respectful and kind</li>
          <li>Share helpful community information</li>
          <li>Use announcements for important updates</li>
          <li>Add location for local events or services</li>
        </ul>
      </div>
    </div>
  );
};

export default Create;
