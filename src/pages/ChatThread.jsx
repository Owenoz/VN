import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Image as ImageIcon, Smile, MoreVertical, Phone, Video } from 'lucide-react';
import { supabase } from '../config/supabase';
import { useAuth } from '../contexts/AuthContext';
import { formatTimeAgo } from '../utils/dateUtils';
import Button from '../components/common/Button';
import './ChatThread.css';

function ChatThread() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [otherUser, setOtherUser] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (conversationId && user) {
      fetchConversation();
      fetchMessages();
      markMessagesAsRead();
      subscribeToMessages();
    }
  }, [conversationId, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchConversation = async () => {
    try {
      const { data, error } = await supabase
        .from('conversations')
        .select(`
          *,
          participant1:profiles!conversations_participant1_id_fkey(id, full_name, avatar_url, phone),
          participant2:profiles!conversations_participant2_id_fkey(id, full_name, avatar_url, phone)
        `)
        .eq('id', conversationId)
        .single();

      if (error) throw error;

      const other = data.participant1_id === user.id 
        ? data.participant2 
        : data.participant1;
      
      setConversation(data);
      setOtherUser(other);
    } catch (error) {
      console.error('Error fetching conversation:', error);
    }
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const markMessagesAsRead = async () => {
    try {
      await supabase
        .from('messages')
        .update({ read: true })
        .eq('conversation_id', conversationId)
        .eq('sender_id', otherUser?.id || '')
        .eq('read', false);
    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  };

  const subscribeToMessages = () => {
    const subscription = supabase
      .channel(`conversation:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`
        },
        (payload) => {
          setMessages(current => [...current, payload.new]);
          if (payload.new.sender_id !== user.id) {
            markMessagesAsRead();
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || sending) return;

    try {
      setSending(true);

      const { data, error } = await supabase
        .from('messages')
        .insert({
          conversation_id: conversationId,
          sender_id: user.id,
          content: newMessage.trim(),
          read: false
        })
        .select()
        .single();

      if (error) throw error;

      // Update conversation's updated_at
      await supabase
        .from('conversations')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', conversationId);

      setNewMessage('');
      inputRef.current?.focus();
      
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const groupMessagesByDate = (messages) => {
    const groups = {};
    
    messages.forEach(message => {
      const date = new Date(message.created_at).toLocaleDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });

    return groups;
  };

  const isToday = (date) => {
    const today = new Date().toLocaleDateString();
    return date === today;
  };

  const isYesterday = (date) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return date === yesterday.toLocaleDateString();
  };

  const formatDateLabel = (date) => {
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return date;
  };

  const messageGroups = groupMessagesByDate(messages);

  if (!conversation || !otherUser) {
    return (
      <div className="chat-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="chat-thread">
      {/* Header */}
      <div className="chat-header">
        <button className="back-btn" onClick={() => navigate('/messages')}>
          <ArrowLeft size={24} />
        </button>
        
        <div className="chat-user-info" onClick={() => navigate(`/profile/${otherUser.id}`)}>
          {otherUser.avatar_url ? (
            <img src={otherUser.avatar_url} alt={otherUser.full_name} className="user-avatar" />
          ) : (
            <div className="user-avatar-placeholder">
              {otherUser.full_name?.charAt(0) || 'U'}
            </div>
          )}
          <div className="user-details">
            <h2>{otherUser.full_name}</h2>
            {isTyping && <span className="typing-indicator">typing...</span>}
          </div>
        </div>

        <div className="chat-actions">
          {otherUser.phone && (
            <button className="action-btn" onClick={() => window.location.href = `tel:${otherUser.phone}`}>
              <Phone size={20} />
            </button>
          )}
          <button className="action-btn">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="messages-container">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="empty-messages">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          Object.entries(messageGroups).map(([date, msgs]) => (
            <div key={date} className="message-group">
              <div className="date-divider">
                <span>{formatDateLabel(date)}</span>
              </div>
              {msgs.map((message, index) => {
                const isMine = message.sender_id === user.id;
                const showAvatar = !isMine && (
                  index === msgs.length - 1 || 
                  msgs[index + 1]?.sender_id !== message.sender_id
                );

                return (
                  <div
                    key={message.id}
                    className={`message ${isMine ? 'mine' : 'theirs'}`}
                  >
                    {showAvatar && (
                      <div className="message-avatar">
                        {otherUser.avatar_url ? (
                          <img src={otherUser.avatar_url} alt={otherUser.full_name} />
                        ) : (
                          <div className="avatar-placeholder-small">
                            {otherUser.full_name?.charAt(0) || 'U'}
                          </div>
                        )}
                      </div>
                    )}
                    {!showAvatar && !isMine && <div className="message-spacer"></div>}
                    
                    <div className="message-bubble">
                      <p>{message.content}</p>
                      <span className="message-time">
                        {new Date(message.created_at).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form className="message-input-container" onSubmit={handleSendMessage}>
        <button type="button" className="input-action-btn" disabled>
          <ImageIcon size={20} />
        </button>
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          disabled={sending}
        />

        <button type="button" className="input-action-btn" disabled>
          <Smile size={20} />
        </button>
        
        <button 
          type="submit" 
          className="send-btn"
          disabled={!newMessage.trim() || sending}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}

export default ChatThread;
