import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MessageCircle, Plus, Check, CheckCheck } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import { formatTimeAgo } from '../utils/dateUtils';
import Button from '../components/common/Button';
import './Messages.css';

function Messages() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    fetchConversations();

    // Setup realtime subscription
    const subscription = supabase
      .channel('messages')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages'
        },
        () => {
          fetchConversations(); // Refresh conversations on any message change
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe();
    };
  }, [user]);

  const fetchConversations = async () => {
    if (!user) return;

    try {
      setLoading(true);
      
      // Fetch conversations where user is a participant
      const { data, error } = await supabase
        .from('conversations')
        .select(`
          *,
          participant1:profiles!conversations_participant1_id_fkey(id, full_name, avatar_url),
          participant2:profiles!conversations_participant2_id_fkey(id, full_name, avatar_url),
          last_message:messages(content, created_at, sender_id, read)
        `)
        .or(`participant1_id.eq.${user.id},participant2_id.eq.${user.id}`)
        .order('updated_at', { ascending: false });

      if (error) throw error;

      // Process conversations to get the other participant and last message
      const processedConversations = (data || []).map(conv => {
        const otherParticipant = conv.participant1_id === user.id 
          ? conv.participant2 
          : conv.participant1;
        
        const lastMessage = conv.last_message?.[0] || null;
        const isUnread = lastMessage && 
                        lastMessage.sender_id !== user.id && 
                        !lastMessage.read;

        return {
          ...conv,
          otherParticipant,
          lastMessage,
          isUnread
        };
      });

      setConversations(processedConversations);
      
      // Count unread messages
      const unread = processedConversations.filter(c => c.isUnread).length;
      setUnreadCount(unread);
      
    } catch (error) {
      console.error('Error fetching conversations:', error);
      setConversations([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  };

  const filteredConversations = conversations.filter(conv => {
    if (!searchQuery) return true;
    const name = conv.otherParticipant?.full_name?.toLowerCase() || '';
    const lastMsg = conv.lastMessage?.content?.toLowerCase() || '';
    return name.includes(searchQuery.toLowerCase()) || 
           lastMsg.includes(searchQuery.toLowerCase());
  });

  const getMessagePreview = (message) => {
    if (!message) return 'No messages yet';
    if (message.content.length > 60) {
      return message.content.substring(0, 60) + '...';
    }
    return message.content;
  };

  return (
    <div className="messages-page">
      {/* Header */}
      <div className="messages-header">
        <div className="header-title">
          <h1>Messages</h1>
          {unreadCount > 0 && (
            <span className="unread-badge">{unreadCount}</span>
          )}
        </div>
        <Button
          size="small"
          onClick={() => navigate('/messages/new')}
          className="new-message-btn"
        >
          <Plus size={18} />
          New
        </Button>
      </div>

      {/* Search */}
      <div className="search-box">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search conversations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Conversations List */}
      <div className="conversations-list">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading conversations...</p>
          </div>
        ) : filteredConversations.length === 0 ? (
          <div className="empty-state">
            <MessageCircle size={64} />
            <h3>No Conversations Yet</h3>
            <p>Start a conversation by clicking the New button above</p>
            <Button onClick={() => navigate('/messages/new')}>
              <Plus size={18} />
              Start Conversation
            </Button>
          </div>
        ) : (
          filteredConversations.map(conversation => (
            <div
              key={conversation.id}
              className={`conversation-item ${conversation.isUnread ? 'unread' : ''}`}
              onClick={() => navigate(`/messages/${conversation.id}`)}
            >
              <div className="conversation-avatar">
                {conversation.otherParticipant?.avatar_url ? (
                  <img 
                    src={conversation.otherParticipant.avatar_url} 
                    alt={conversation.otherParticipant.full_name}
                  />
                ) : (
                  <div className="avatar-placeholder">
                    {conversation.otherParticipant?.full_name?.charAt(0) || 'U'}
                  </div>
                )}
                {conversation.isUnread && <div className="unread-indicator"></div>}
              </div>

              <div className="conversation-content">
                <div className="conversation-header">
                  <h3>{conversation.otherParticipant?.full_name || 'Unknown User'}</h3>
                  {conversation.lastMessage && (
                    <span className="message-time">
                      {formatTimeAgo(conversation.lastMessage.created_at)}
                    </span>
                  )}
                </div>
                
                <div className="conversation-preview">
                  {conversation.lastMessage?.sender_id === user.id && (
                    <span className="message-status">
                      {conversation.lastMessage.read ? (
                        <CheckCheck size={14} className="read" />
                      ) : (
                        <Check size={14} className="sent" />
                      )}
                    </span>
                  )}
                  <p>{getMessagePreview(conversation.lastMessage)}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Messages;
