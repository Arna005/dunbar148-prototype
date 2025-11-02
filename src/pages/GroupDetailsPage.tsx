import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../css/GroupDetailsPage.css'

interface GroupMember {
  id: string;
  name: string;
  role: 'admin' | 'member';
  joinDate: string;
  avatar?: string;
}

interface Group {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  currentMembers: number;
  maxMembers: number;
  category: string;
  tags: string[];
  isMember: boolean;
  icon: string;
  createdDate: string;
  activityLevel: 'high' | 'medium' | 'low';
}

const GroupDetailsPage: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  
  // Mock data for gruppen
  const [group, setGroup] = useState<Group>({
    id: groupId || '1',
    name: 'Produktledelse',
    description: 'Diskuter produktstrategi og UX',
    fullDescription: 'En dynamisk gruppe for produktledere, produktdesignere og alle som er interessert i produktutvikling. Vi deler erfaringer, diskuterer case studies og utforsker nye trender innen produktledelse og brukeropplevelse.',
    currentMembers: 89,
    maxMembers: 148,
    category: 'Product',
    tags: ['produkt', 'ux', 'strategi', 'ledelse', 'innovasjon'],
    isMember: false,
    icon: '🚀',
    createdDate: '2024-01-15',
    activityLevel: 'high'
  });

  // Mock data for medlemmer
  const [members, setMembers] = useState<GroupMember[]>([
    { id: '1', name: 'Kari Nordmann', role: 'admin', joinDate: '2024-01-15' },
    { id: '2', name: 'Ola Hansen', role: 'member', joinDate: '2024-01-20' },
    { id: '3', name: 'Per Olsen', role: 'member', joinDate: '2024-01-22' },
    { id: '4', name: 'Lisa Zhang', role: 'member', joinDate: '2024-02-01' },
    { id: '5', name: 'Mikael Berg', role: 'member', joinDate: '2024-02-05' },
  ]);

  const [isJoined, setIsJoined] = useState(group.isMember);

  const handleJoinGroup = () => {
    setIsJoined(true);
    setGroup(prev => ({
      ...prev,
      isMember: true,
      currentMembers: prev.currentMembers + 1
    }));
    // Legg til bruker som medlem
    setMembers(prev => [...prev, {
      id: 'current-user',
      name: 'Deg',
      role: 'member',
      joinDate: new Date().toISOString().split('T')[0]
    }]);
  };

  const handleLeaveGroup = () => {
    setIsJoined(false);
    setGroup(prev => ({
      ...prev,
      isMember: false,
      currentMembers: prev.currentMembers - 1
    }));
    // Fjern bruker fra medlemsliste
    setMembers(prev => prev.filter(member => member.id !== 'current-user'));
  };

  const memberPercentage = (group.currentMembers / group.maxMembers) * 100;
  const isAlmostFull = memberPercentage > 80;

  return (
    <div className="group-details-page">
      {/* Header med tilbake-knapp */}
      <div className="group-header-section">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Tilbake
        </button>
        <div className="group-header-main">
          <div className="group-icon-large">{group.icon}</div>
          <div className="group-header-info">
            <h1>{group.name}</h1>
            <p className="group-category">{group.category}</p>
            <div className="member-count-badge">
              {group.currentMembers}/{group.maxMembers} medlemmer
            </div>
          </div>
        </div>
      </div>

      {/* Handlingsknapper */}
      <div className="action-buttons">
        {!isJoined ? (
          <button 
            className={`join-btn-large ${isAlmostFull ? 'warning' : ''}`}
            onClick={handleJoinGroup}
          >
            {isAlmostFull ? 'Snart full! Bli med nå' : 'Bli med i gruppe'}
          </button>
        ) : (
          <div className="member-actions">
            <button className="primary-btn" onClick={() => navigate(`/group/${group.id}/feed`)}>Gå til gruppe</button>
            <button className="secondary-btn" onClick={handleLeaveGroup}>
              Forlat gruppe
            </button>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="membership-progress-section">
        <div className="progress-info">
          <span>Gruppekapasitet</span>
          <span>{Math.round(memberPercentage)}% full</span>
        </div>
        <div className="progress-bar-large">
          <div 
            className="progress-fill"
            style={{ width: `${memberPercentage}%` }}
          ></div>
        </div>
        {isAlmostFull && (
          <p className="warning-text">⏳ Denne gruppen er snart full!</p>
        )}
      </div>

      {/* Gruppebeskrivelse */}
      <div className="description-section">
        <h2>Om gruppen</h2>
        <p>{group.fullDescription}</p>
        
        <div className="group-stats">
          <div className="stat-item">
            <span className="stat-value">{group.currentMembers}</span>
            <span className="stat-label">Medlemmer</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {group.activityLevel === 'high' ? 'Høy' : 
               group.activityLevel === 'medium' ? 'Middels' : 'Lav'}
            </span>
            <span className="stat-label">Aktivitet</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {new Date(group.createdDate).toLocaleDateString('no')}
            </span>
            <span className="stat-label">Startet</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="tags-section">
        <h3>Emner og interesser</h3>
        <div className="tags-container">
          {group.tags.map(tag => (
            <span key={tag} className="tag-large">#{tag}</span>
          ))}
        </div>
      </div>

      {/* Medlemsliste */}
      <div className="members-section">
        <h2>Medlemmer ({members.length})</h2>
        <div className="members-list">
          {members.map(member => (
            <div key={member.id} className="member-card">
              <div className="member-avatar">
                {member.name.charAt(0)}
              </div>
              <div className="member-info">
                <h4>{member.name}</h4>
                <div className="member-details">
                  <span className={`member-role ${member.role}`}>
                    {member.role === 'admin' ? 'Administrator' : 'Medlem'}
                  </span>
                  <span className="join-date">
                    Medlem siden {new Date(member.joinDate).toLocaleDateString('no')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gruppeadministrasjon (kun for admin) */}
      {members.some(m => m.id === 'current-user' && m.role === 'admin') && (
        <div className="admin-section">
          <h2>Gruppeadministrasjon</h2>
          <div className="admin-actions">
            <button className="admin-btn">Rediger gruppeinfo</button>
            <button className="admin-btn">Administrer medlemmer</button>
            <button className="admin-btn">Gruppestatistikk</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupDetailsPage;