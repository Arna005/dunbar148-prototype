import React, { useState } from 'react';
import '../css/Pages.css';

// Definer interface for gruppedata
interface Group {
  id: string;
  name: string;
  shortName: string;
  description: string;
  currentMembers: number;
  maxMembers: number;
  category: string;
  tags: string[];
  isMember: boolean;
  icon: string;
}

const HomePage: React.FC = () => {
  // State for brukerens grupper
  const [userGroups, setUserGroups] = useState<Group[]>([
    {
      id: '1',
      name: 'Ledelsesgruppen',
      shortName: 'Led.',
      description: 'Delt kunnskap og erfaringer om ledelse',
      currentMembers: 87,
      maxMembers: 148,
      category: 'Leadership',
      tags: ['ledelse', 'team', 'strategi'],
      isMember: true,
      icon: '🎯'
    },
    {
      id: '2',
      name: 'Personlig Vekst',
      shortName: 'Pers.',
      description: 'Teknikker for personlig utvikling',
      currentMembers: 45,
      maxMembers: 148,
      category: 'Personal Growth',
      tags: ['selvutvikling', 'mental-helse'],
      isMember: true,
      icon: '🌱'
    }
  ]);

  // State for anbefalte grupper
  const [recommendedGroups, setRecommendedGroups] = useState<Group[]>([
    {
      id: '3',
      name: 'Produktledelse',
      shortName: 'Prod.',
      description: 'Diskuter produktstrategi og UX',
      currentMembers: 89,
      maxMembers: 148,
      category: 'Product',
      tags: ['teknologi', 'ledelse'],
      isMember: false,
      icon: '🚀'
    },
    {
      id: '4',
      name: 'Teknologi & Innovasjon',
      shortName: 'Tek.',
      description: 'Utforsk ny teknologi og innovasjon',
      currentMembers: 124,
      maxMembers: 148,
      category: 'Technology',
      tags: ['teknologi', 'framtid'],
      isMember: false,
      icon: '💡'
    },
    {
      id: '5',
      name: 'Startup Mentalitet',
      shortName: 'Startup',
      description: 'For gründere og startup-tankesett',
      currentMembers: 142,
      maxMembers: 148,
      category: 'Entrepreneurship',
      tags: ['startup', 'gründer'],
      isMember: false,
      icon: '🔥'
    }
  ]);

  // Funksjon for å bli med i en gruppe
  const handleJoinGroup = (groupId: string) => {
    setRecommendedGroups(prevGroups => 
      prevGroups.map(group => 
        group.id === groupId 
          ? { ...group, isMember: true, currentMembers: group.currentMembers + 1 }
          : group
      )
    );

    // Flytt gruppen fra anbefalte til brukerens grupper
    const groupToJoin = recommendedGroups.find(group => group.id === groupId);
    if (groupToJoin) {
      setUserGroups(prev => [...prev, { ...groupToJoin, isMember: true }]);
      
      // Fjern fra anbefalte grupper
      setRecommendedGroups(prev => prev.filter(group => group.id !== groupId));
    }
  };

  // Funksjon for å forlate en gruppe
  const handleLeaveGroup = (groupId: string) => {
    setUserGroups(prevGroups => 
      prevGroups.map(group => 
        group.id === groupId 
          ? { ...group, isMember: false, currentMembers: group.currentMembers - 1 }
          : group
      )
    );

    // Flytt gruppen tilbake til anbefalte
    const groupToLeave = userGroups.find(group => group.id === groupId);
    if (groupToLeave) {
      setRecommendedGroups(prev => [...prev, { ...groupToLeave, isMember: false }]);
      setUserGroups(prev => prev.filter(group => group.id !== groupId));
    }
  };

  return (
    <div className="home-page">
      {/* Hero seksjon med bilde */}
      <div className="hero-section">
        <div className="hero-overlay">
          <h1>Ditt læringsfellesskap</h1>
          <div className="welcome-card">
            <h2>Velkommen tilbake, Ida!</h2>
            <p>Godt å se deg igjen i fellesskapet</p>
          </div>
        </div>
      </div>

      {/* Dine grupper - enkel ikon layout */}
      <div className="section">
        <h2 className="section-title">Dine grupper ({userGroups.length})</h2>
        <div className="groups-grid-simple">
          {userGroups.map(group => (
            <div key={group.id} className="group-icon-card">
              <div className="group-icon">{group.icon}</div>
              <div className="group-name">{group.shortName}</div>
              <div className="member-count">{group.currentMembers}/148</div>
              <button 
                className="leave-btn"
                onClick={() => handleLeaveGroup(group.id)}
              >
                Forlat
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Anbefalte grupper - enkel liste */}
      <div className="section">
        <h2 className="section-title">Anbefalte grupper</h2>
        <div className="recommended-groups">
          {recommendedGroups.map(group => (
            <div key={group.id} className="group-list-card">
              <div className="group-header">
                <span className="group-emoji">{group.icon}</span>
                <div className="group-info">
                  <h3>{group.name}</h3>
                  <p>{group.currentMembers}/148 medlemmer</p>
                  <div className="group-tags">
                    {group.tags.map(tag => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              <button 
                className={`join-btn ${group.currentMembers > 140 ? 'warning' : ''}`}
                onClick={() => handleJoinGroup(group.id)}
              >
                {group.currentMembers > 140 ? 'Snart full!' : 'Bli med'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;