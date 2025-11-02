import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../css/GroupFeedPage.css';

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
  userHasLiked?: boolean; // Ny: om brukeren har likt innlegget
}

const GroupFeedPage: React.FC = () => {
  // Bruk groupId parameteren eller gi den en standardverdi
  const { groupId = '1' } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  
  const [activeFilter, setActiveFilter] = useState<'all' | 'learning' | 'questions' | 'resources'>('all');

  // Mock data for feed med initial likes
  const [feedItems, setFeedItems] = useState<FeedItem[]>([
    {
      id: '1',
      type: 'learning_post',
      title: '5 prinsipper for effektiv teamledelse',
      content: 'Etter 10 år som produktleder har jeg identifisert fem grunnleggende prinsipper som alltid har gitt resultater...',
      author: { id: '1', name: 'Kari Nordmann', role: 'admin' },
      timestamp: '3 dager siden',
      metrics: { upvotes: 42, comments: 23 },
      userHasLiked: false
    },
    {
      id: '2',
      type: 'question',
      title: 'Hvordan håndterer dere motstand til endring i teamet?',
      content: 'Vi innfører nye agile praksiser og møter mye motstand. Noen som har gode erfaringer med dette?',
      author: { id: '2', name: 'Ola Hansen', role: 'member' },
      timestamp: '1 dag siden',
      metrics: { answers: 15 },
      status: 'solved',
      userHasLiked: true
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

  // Like funksjonalitet
  const handleLike = (itemId: string) => {
    setFeedItems(prevItems => 
      prevItems.map(item => {
        if (item.id === itemId) {
          const currentLikes = item.metrics.upvotes || 0;
          const userCurrentlyLiked = item.userHasLiked;
          
          // Beregn nye verdier
          let newLikes = currentLikes;
          let newUserLiked = !userCurrentlyLiked;
          
          if (userCurrentlyLiked) {
            // Bruker fjerner like - sørg for at likes ikke går under 0
            newLikes = Math.max(0, currentLikes - 1);
          } else {
            // Bruker legger til like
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

  // Bruk groupId i console.log for debugging (valgfritt)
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
          {/* Vis groupId for debugging (kan fjernes senere) */}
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
                  <span className="metric">💬 {item.metrics.comments}</span>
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
              <button className="action-btn">Kommenter</button>
              <button className="action-btn">Del</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupFeedPage;