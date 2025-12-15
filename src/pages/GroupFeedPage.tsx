import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../css/GroupFeedPage.css';

interface Comment {
  id: string;
  author: {
    id: string;
    name: string;
    role: 'admin' | 'member';
  };
  content: string;
  timestamp: string;
  upvotes?: number;
  userHasLiked?: boolean;
}

interface FeedItem {
  id: string;
  type: 'learning_post' | 'question' | 'resource' | 'meeting' | 'success_story';
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    role: 'admin' | 'member';
  };
  timestamp: string;
  metrics: {
    upvotes?: number;
    answers?: number;
    participants?: number;
    comments?: number;
  };
  status?: 'solved' | 'active';
  resourceType?: 'book' | 'article' | 'video' | 'template';
  userHasLiked?: boolean;
  comments?: Comment[];
  showComments?: boolean;
}

const GroupFeedPage: React.FC = () => {
  const { groupId = '1' } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  
  const [activeFilter, setActiveFilter] = useState<'all' | 'learning' | 'questions' | 'resources'>('all');
  const [newComment, setNewComment] = useState<string>('');
  const [activeCommentItem, setActiveCommentItem] = useState<string | null>(null);


  // Mock data for feed med kommentarer
  const [feedItems, setFeedItems] = useState<FeedItem[]>([
    {
      id: '1',
      type: 'learning_post',
      title: '5 prinsipper for effektiv teamledelse',
      content: 'Etter 10 år som produktleder har jeg identifisert fem grunnleggende prinsipper som alltid har gitt resultater...',
      author: { id: '1', name: 'Kari Nordmann', role: 'admin' },
      timestamp: '3 dager siden',
      metrics: { upvotes: 42, comments: 3 },
      userHasLiked: false,
      showComments: false,
      comments: [
        {
          id: 'c1',
          author: { id: '2', name: 'Ola Hansen', role: 'member' },
          content: 'Spennende innlegg! Prinsipp 3 var spesielt nyttig for meg.',
          timestamp: '2 dager siden',
          upvotes: 5,
          userHasLiked: false
        },
        {
          id: 'c2', 
          author: { id: '3', name: 'Per Olsen', role: 'member' },
          content: 'Har du erfaring med hvordan disse prinsippene fungerer i distribuert team?',
          timestamp: '1 dag siden',
          upvotes: 3,
          userHasLiked: true
        },
        {
          id: 'c3',
          author: { id: '4', name: 'Lisa Zhang', role: 'member' },
          content: 'Takk for at du deler! Jeg skal prøve prinsipp 1 i mitt neste møte.',
          timestamp: '4 timer siden',
          upvotes: 1,
          userHasLiked: false
        }
      ]
    },
    {
      id: '2',
      type: 'question',
      title: 'Hvordan håndterer dere motstand til endring i teamet?',
      content: 'Vi innfører nye agile praksiser og møter mye motstand. Noen som har gode erfaringer med dette?',
      author: { id: '2', name: 'Ola Hansen', role: 'member' },
      timestamp: '1 dag siden',
      metrics: { answers: 15, comments: 2 },
      status: 'solved',
      userHasLiked: true,
      showComments: false,
      comments: [
        {
          id: 'c4',
          author: { id: '1', name: 'Kari Nordmann', role: 'admin' },
          content: 'Jeg har hatt suksess med å involvere teamet tidlig i endringsprosessen.',
          timestamp: '20 timer siden',
          upvotes: 8,
          userHasLiked: false
        },
        {
          id: 'c5',
          author: { id: '5', name: 'Mikael Berg', role: 'member' },
          content: 'Kommunikasjon er nøkkelen! Forklar "hvorfor" bak endringen.',
          timestamp: '15 timer siden',
          upvotes: 6,
          userHasLiked: false
        }
      ]
    },
    {
      id: '3',
      type: 'resource',
      title: 'Bok-anbefaling: "Team Topologies"',
      content: 'Fantastisk bok som har revolusjonert hvordan vi tenker om team-struktur og samhandling.',
      author: { id: '3', name: 'Per Olsen', role: 'member' },
      timestamp: '4 timer siden',
      metrics: { upvotes: 38 },
      resourceType: 'book',
      userHasLiked: false
    },
    {
      id: '4',
      type: 'meeting',
      title: 'Månedlig lunsjsamling',
      content: 'La oss diskutere utfordringer og løsninger rundt produktroadmapping.',
      author: { id: '1', name: 'Kari Nordmann', role: 'admin' },
      timestamp: 'I morgen • 12:00',
      metrics: { participants: 12 },
      userHasLiked: false
    },
    {
      id: '5',
      type: 'success_story',
      title: 'Gjennomførte vår første agile sprint!',
      content: 'Takk for alle gode råd! Vi klarte vår første sprint med 100% leveranse.',
      author: { id: '4', name: 'Lisa Zhang', role: 'member' },
      timestamp: '1 uke siden',
      metrics: { upvotes: 28, comments: 8 },
      userHasLiked: false
    }
  ]);

  // Like funksjonalitet for feed items
  const handleLike = (itemId: string) => {
    setFeedItems(prevItems => 
      prevItems.map(item => {
        if (item.id === itemId) {
          const currentLikes = item.metrics.upvotes || 0;
          const userCurrentlyLiked = item.userHasLiked;
          
          let newLikes = currentLikes;
          let newUserLiked = !userCurrentlyLiked;
          
          if (userCurrentlyLiked) {
            newLikes = Math.max(0, currentLikes - 1);
          } else {
            newLikes = currentLikes + 1;
          }
          
          return {
            ...item,
            metrics: {
              ...item.metrics,
              upvotes: newLikes
            },
            userHasLiked: newUserLiked
          };
        }
        return item;
      })
    );
  };

  // Like funksjonalitet for kommentarer
  const handleLikeComment = (itemId: string, commentId: string) => {
    setFeedItems(prevItems => 
      prevItems.map(item => {
        if (item.id === itemId && item.comments) {
          return {
            ...item,
            comments: item.comments.map(comment => {
              if (comment.id === commentId) {
                const currentLikes = comment.upvotes || 0;
                const userCurrentlyLiked = comment.userHasLiked;
                
                let newLikes = currentLikes;
                let newUserLiked = !userCurrentlyLiked;
                
                if (userCurrentlyLiked) {
                  newLikes = Math.max(0, currentLikes - 1);
                } else {
                  newLikes = currentLikes + 1;
                }
                
                return {
                  ...comment,
                  upvotes: newLikes,
                  userHasLiked: newUserLiked
                };
              }
              return comment;
            })
          };
        }
        return item;
      })
    );
  };

  // Toggle visning av kommentarer
  const toggleComments = (itemId: string) => {
    setFeedItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId 
          ? { ...item, showComments: !item.showComments }
          : item
      )
    );
  };

  // Legg til ny kommentar
  const handleAddComment = (itemId: string) => {
    if (!newComment.trim()) return;

    const newCommentObj: Comment = {
      id: `comment-${Date.now()}`,
      author: { id: 'current-user', name: 'Deg', role: 'member' },
      content: newComment,
      timestamp: 'Nå nettopp',
      upvotes: 0,
      userHasLiked: false
    };

    setFeedItems(prevItems => 
      prevItems.map(item => {
        if (item.id === itemId) {
          const currentComments = item.comments || [];
          const currentCommentCount = item.metrics.comments || 0;
          
          return {
            ...item,
            comments: [newCommentObj, ...currentComments],
            metrics: {
              ...item.metrics,
              comments: currentCommentCount + 1
            },
            showComments: true
          };
        }
        return item;
      })
    );

    setNewComment('');
    setActiveCommentItem(null);
  };

  // Start kommentering på et spesifikt item
  const startCommenting = (itemId: string) => {
    setActiveCommentItem(itemId);
    const item = feedItems.find(item => item.id === itemId);
    if (item && !item.showComments) {
      toggleComments(itemId);
    }
  };

  // groupId i console.log for debugging
  React.useEffect(() => {
    console.log(`GroupFeed loaded for group: ${groupId}`);
  }, [groupId]);

  const filteredItems = activeFilter === 'all' 
    ? feedItems 
    : feedItems.filter(item => {
        if (activeFilter === 'learning') return item.type === 'learning_post';
        if (activeFilter === 'questions') return item.type === 'question';
        if (activeFilter === 'resources') return item.type === 'resource';
        return true;
      });

  const getTypeIcon = (type: FeedItem['type']) => {
    switch (type) {
      case 'learning_post': return '📚';
      case 'question': return '❓';
      case 'resource': return '📖';
      case 'meeting': return '🎯';
      case 'success_story': return '🏆';
      default: return '📄';
    }
  };

  const getTypeLabel = (type: FeedItem['type']) => {
    switch (type) {
      case 'learning_post': return 'LÆRING';
      case 'question': return 'SPØRSMÅL';
      case 'resource': return 'RESSURS';
      case 'meeting': return 'MØTE';
      case 'success_story': return 'SUKSESS';
      default: return 'INNLEGG';
    }
  };

  return (
    <div className="group-feed-page">
      {/* Header */}
      <header className="feed-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Tilbake
        </button>
        <div className="feed-title">
          <h1>🚀 Produktledelse</h1>
          <p>89 medlemmer • Høy aktivitet</p>
          <small style={{ opacity: 0.6 }}>Group ID: {groupId}</small>
        </div>
        <button className="settings-button">⚙️</button>
      </header>

      {/* Velkommen-banner */}
      <div className="welcome-banner">
        <h2>Velkommen til produktledergruppen!</h2>
        <p>Delt kunnskap, støtt hverandre, voks sammen</p>
      </div>

      {/* Actions og filter */}
      <div className="feed-actions">
        <button className="new-post-btn">➕ Nytt innlegg</button>
        <div className="filter-tabs">
          {['all', 'learning', 'questions', 'resources'].map(filter => (
            <button
              key={filter}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter as any)}
            >
              {filter === 'all' ? 'Alle' :
               filter === 'learning' ? 'Læring' :
               filter === 'questions' ? 'Spørsmål' : 'Ressurser'}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="feed-container">
        {filteredItems.map(item => (
          <div key={item.id} className={`feed-item ${item.type}`}>
            <div className="item-header">
              <span className="item-type">
                {getTypeIcon(item.type)} {getTypeLabel(item.type)}
              </span>
              <span className="item-timestamp">{item.timestamp}</span>
            </div>
            
            <div className="item-content">
              <h3>{item.title}</h3>
              <p>{item.content}</p>
              
              {item.resourceType && (
                <span className="resource-tag">
                  {item.resourceType === 'book' && '📚 Bok'}
                  {item.resourceType === 'article' && '📄 Artikkel'}
                  {item.resourceType === 'video' && '🎥 Video'}
                  {item.resourceType === 'template' && '📋 Mal'}
                </span>
              )}
            </div>

            <div className="item-footer">
              <div className="author-info">
                <span className="author-avatar">
                  {item.author.name.charAt(0)}
                </span>
                <span className="author-name">
                  {item.author.name}
                  {item.author.role === 'admin' && ' 👑'}
                </span>
              </div>
              
              <div className="item-metrics">
                {item.metrics.upvotes !== undefined && (
                  <span className={`metric like-count ${item.userHasLiked ? 'liked' : ''}`}>
                    👍 {item.metrics.upvotes}
                  </span>
                )}
                {item.metrics.answers && (
                  <span className="metric">💬 {item.metrics.answers}</span>
                )}
                {item.metrics.comments && (
                  <button 
                    className={`metric comment-count ${item.showComments ? 'active' : ''}`}
                    onClick={() => toggleComments(item.id)}
                  >
                    💬 {item.metrics.comments}
                  </button>
                )}
                {item.metrics.participants && (
                  <span className="metric">👥 {item.metrics.participants}</span>
                )}
                {item.status === 'solved' && (
                  <span className="status solved">✅ Løst</span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="item-actions">
              <button 
                className={`action-btn like-btn ${item.userHasLiked ? 'liked' : ''}`}
                onClick={() => handleLike(item.id)}
              >
                {item.userHasLiked ? 'Liker' : 'Like'}
              </button>
              <button 
                className="action-btn comment-btn"
                onClick={() => startCommenting(item.id)}
              >
                Kommenter
              </button>
              <button className="action-btn">Del</button>
            </div>

            {/* Kommentar input (kun vises når aktiv) */}
            {activeCommentItem === item.id && (
              <div className="comment-input-section">
                <textarea
                  className="comment-textarea"
                  placeholder="Skriv en kommentar..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  rows={3}
                />
                <div className="comment-actions">
                  <button 
                    className="comment-cancel-btn"
                    onClick={() => {
                      setActiveCommentItem(null);
                      setNewComment('');
                    }}
                  >
                    Avbryt
                  </button>
                  <button 
                    className="comment-submit-btn"
                    onClick={() => handleAddComment(item.id)}
                    disabled={!newComment.trim()}
                  >
                    Legg til
                  </button>
                </div>
              </div>
            )}

            {/* Kommentarliste */}
            {item.showComments && item.comments && item.comments.length > 0 && (
              <div className="comments-section">
                <div className="comments-list">
                  {item.comments.map(comment => (
                    <div key={comment.id} className="comment-card">
                      <div className="comment-header">
                        <div className="comment-author">
                          <span className="comment-avatar">
                            {comment.author.name.charAt(0)}
                          </span>
                          <span className="comment-author-name">
                            {comment.author.name}
                            {comment.author.role === 'admin' && ' 👑'}
                          </span>
                          <span className="comment-timestamp">
                            {comment.timestamp}
                          </span>
                        </div>
                        {comment.upvotes !== undefined && (
                          <button 
                            className={`comment-like-btn ${comment.userHasLiked ? 'liked' : ''}`}
                            onClick={() => handleLikeComment(item.id, comment.id)}
                          >
                            👍 {comment.upvotes}
                          </button>
                        )}
                      </div>
                      <p className="comment-content">{comment.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupFeedPage;