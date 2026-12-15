import { useState } from 'react';
import './Polls.css';

const Polls = () => {
  const [polls, setPolls] = useState([
    {
      id: 1,
      question: 'What should be the priority development project for 2027?',
      options: [
        { id: 1, text: 'Bore hole for clean water', votes: 45 },
        { id: 2, text: 'Community health center upgrade', votes: 38 },
        { id: 3, text: 'Road improvement', votes: 52 },
        { id: 4, text: 'School classroom construction', votes: 29 }
      ],
      totalVotes: 164,
      createdBy: 'Village Chairman',
      endsAt: '2026-12-31',
      status: 'active',
      userVoted: false
    },
    {
      id: 2,
      question: 'Best day for weekly community market?',
      options: [
        { id: 1, text: 'Monday', votes: 12 },
        { id: 2, text: 'Wednesday', votes: 28 },
        { id: 3, text: 'Friday', votes: 15 },
        { id: 4, text: 'Saturday', votes: 42 }
      ],
      totalVotes: 97,
      createdBy: 'Market Committee',
      endsAt: '2026-12-20',
      status: 'active',
      userVoted: false
    },
    {
      id: 3,
      question: 'Should we organize an annual village sports day?',
      options: [
        { id: 1, text: 'Yes, very important', votes: 67 },
        { id: 2, text: 'Yes, but not priority', votes: 23 },
        { id: 3, text: 'No, focus on other things', votes: 8 }
      ],
      totalVotes: 98,
      createdBy: 'Youth Club',
      endsAt: '2026-12-25',
      status: 'active',
      userVoted: true,
      userVoteId: 1
    }
  ]);

  const handleVote = (pollId, optionId) => {
    setPolls(polls.map(poll => {
      if (poll.id === pollId && !poll.userVoted) {
        return {
          ...poll,
          userVoted: true,
          userVoteId: optionId,
          totalVotes: poll.totalVotes + 1,
          options: poll.options.map(opt => 
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
          )
        };
      }
      return poll;
    }));
  };

  const getPercentage = (votes, total) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  return (
    <div className="polls-page">
      <div className="polls-header">
        <h1>Community Polls</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Create Poll
        </button>
      </div>

      <div className="polls-grid">
        {polls.map(poll => (
          <div key={poll.id} className="poll-card">
            <div className="poll-header-info">
              <div className="poll-meta">
                <span className="poll-author">📊 by {poll.createdBy}</span>
                <span className="poll-votes">{poll.totalVotes} votes</span>
              </div>
              <div className="poll-deadline">
                Ends: {new Date(poll.endsAt).toLocaleDateString('en-UG')}
              </div>
            </div>

            <h3 className="poll-question">{poll.question}</h3>

            <div className="poll-options">
              {poll.options.map(option => {
                const percentage = getPercentage(option.votes, poll.totalVotes);
                const isUserVote = poll.userVoted && poll.userVoteId === option.id;
                
                return (
                  <button
                    key={option.id}
                    className={`poll-option ${poll.userVoted ? 'voted' : ''} ${isUserVote ? 'user-vote' : ''}`}
                    onClick={() => handleVote(poll.id, option.id)}
                    disabled={poll.userVoted}
                  >
                    <div className="option-text">
                      {isUserVote && <span className="vote-indicator">✓</span>}
                      {option.text}
                    </div>
                    
                    {poll.userVoted && (
                      <>
                        <div 
                          className="option-bar"
                          style={{ width: `${percentage}%` }}
                        />
                        <div className="option-stats">
                          <span className="option-votes">{option.votes} votes</span>
                          <span className="option-percentage">{percentage}%</span>
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {poll.userVoted && (
              <div className="poll-thank-you">
                Thank you for voting! Results are visible to all.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Polls;
