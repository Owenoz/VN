import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, MessageCircle } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import './NewConversation.css';

function NewConversation() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (user) {
      fetchUsers();
    }
  }, [user]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Fetch all users except current user
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url, village_id')
        .neq('id', user.id)
        .order('full_name', { ascending: true });

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const findOrCreateConversation = async (otherUserId) => {
    try {
      setCreating(true);

      // Check if conversation already exists
      const { data: existingConversations, error: findError } = await supabase
        .from('conversations')
        .select('id')
        .or(`and(participant1_id.eq.${user.id},participant2_id.eq.${otherUserId}),and(participant1_id.eq.${otherUserId},participant2_id.eq.${user.id})`);

      if (findError) throw findError;

      if (existingConversations && existingConversations.length > 0) {
        // Conversation exists, navigate to it
        navigate(`/messages/${existingConversations[0].id}`);
        return;
      }

      // Create new conversation
      const { data: newConversation, error: createError } = await supabase
        .from('conversations')
        .insert({
          participant1_id: user.id,
          participant2_id: otherUserId
        })
        .select()
        .single();

      if (createError) throw createError;

      // Navigate to new conversation
      navigate(`/messages/${newConversation.id}`);
      
    } catch (error) {
      console.error('Error creating conversation:', error);
      alert('Failed to start conversation. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  const filteredUsers = users.filter(u => 
    u.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="new-conversation-page">
      {/* Header */}
      <div className="new-conversation-header">
        <button className="back-btn" onClick={() => navigate('/messages')}>
          <ArrowLeft size={24} />
        </button>
        <h1>New Conversation</h1>
      </div>

      {/* Search */}
      <div className="search-box">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoFocus
        />
      </div>

      {/* Users List */}
      <div className="users-list">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="empty-state">
            <MessageCircle size={64} />
            <h3>No Users Found</h3>
            <p>Try adjusting your search</p>
          </div>
        ) : (
          filteredUsers.map(otherUser => (
            <div
              key={otherUser.id}
              className="user-item"
              onClick={() => !creating && findOrCreateConversation(otherUser.id)}
            >
              <div className="user-avatar">
                {otherUser.avatar_url ? (
                  <img src={otherUser.avatar_url} alt={otherUser.full_name} />
                ) : (
                  <div className="avatar-placeholder">
                    {otherUser.full_name?.charAt(0) || 'U'}
                  </div>
                )}
              </div>
              
              <div className="user-info">
                <h3>{otherUser.full_name}</h3>
              </div>

              <button
                className="message-btn"
                disabled={creating}
                onClick={(e) => {
                  e.stopPropagation();
                  findOrCreateConversation(otherUser.id);
                }}
              >
                <MessageCircle size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default NewConversation;
