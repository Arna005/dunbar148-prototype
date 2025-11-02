import React, { useState } from 'react';
import '../css/Pages.css';
import GroupCard from '../components/GroupCard';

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

const GroupsPage: React.FC = () => {
  const [allGroups, setAllGroups] = useState<Group[]>([
    {
      id: '3',
      name: 'Produktledelse',
      shortName: 'Prod.',
      description: 'Diskuter produktstrategi, UX og teamledelse i produktutvikling',
      currentMembers: 89,
      maxMembers: 148,
      category: 'Product',
      tags: ['produkt', 'ux', 'strategi'],
      isMember: false,
      icon: '🚀'
    },
    {
      id: '4',
      name: 'Teknologi & Innovasjon',
      shortName: 'Tek.',
      description: 'Utforsk ny teknologi og innovasjonsmetodologier',
      currentMembers: 124,
      maxMembers: 148,
      category: 'Technology',
      tags: ['teknologi', 'innovasjon', 'framtid'],
      isMember: false,
      icon: '💡'
    },
    {
      id: '5',
      name: 'Startup Mentalitet',
      shortName: 'Startup',
      description: 'For gründere og de med startup-tankesett',
      currentMembers: 142,
      maxMembers: 148,
      category: 'Entrepreneurship',
      tags: ['startup', 'gründer', 'vekst'],
      isMember: false,
      icon: '🔥'
    },
    {
      id: '6',
      name: 'Design Tenkning',
      shortName: 'Design',
      description: 'Utforsk designprinsipper og brukersentrert utvikling',
      currentMembers: 67,
      maxMembers: 148,
      category: 'Design',
      tags: ['design', 'ux', 'brukeropplevelse'],
      isMember: false,
      icon: '🎨'
    },
    {
      id: '7',
      name: 'Data Vitenskap',
      shortName: 'Data',
      description: 'Diskuter machine learning, AI og dataanalyse',
      currentMembers: 98,
      maxMembers: 148,
      category: 'Data Science',
      tags: ['ai', 'machine-learning', 'data'],
      isMember: false,
      icon: '📊'
    }
  ]);

  const handleJoinGroup = (groupId: string) => {
    setAllGroups(prevGroups => 
      prevGroups.map(group => 
        group.id === groupId 
          ? { 
              ...group, 
              isMember: true, 
              currentMembers: group.currentMembers + 1 
            }
          : group
      )
    );
    

  };

  const handleLeaveGroup = (groupId: string) => {
    setAllGroups(prevGroups => 
      prevGroups.map(group => 
        group.id === groupId 
          ? { 
              ...group, 
              isMember: false, 
              currentMembers: group.currentMembers - 1 
            }
          : group
      )
    );
  };

  // Filtrer grupper basert på medlemskap
  const joinedGroups = allGroups.filter(group => group.isMember);
  const availableGroups = allGroups.filter(group => !group.isMember);

  return (
    <div className="page">
      <div className="section">
        <h1 className="section-title">Utforsk alle grupper</h1>
        <p>Finn dine neste læringsfellesskap</p>

        {/* Vis grupper brukeren allerede er medlem av */}
        {joinedGroups.length > 0 && (
          <div className="joined-groups-section">
            <h3>Dine medlemskap ({joinedGroups.length})</h3>
            <div className="recommended-groups">
              {joinedGroups.map(group => (
                <div key={group.id} className="group-list-card member">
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
                    className="leave-btn"
                    onClick={() => handleLeaveGroup(group.id)}
                  >
                    Forlat
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tilgjengelige grupper */}
        <div className="available-groups-section">
          <h3>Tilgjengelige grupper ({availableGroups.length})</h3>
          {availableGroups.length === 0 ? (
            <div className="empty-state">
              <p>Ingen flere grupper å vise</p>
              <p>Du er allerede medlem av alle tilgjengelige grupper!</p>
            </div>
          ) : (
            <div className="recommended-groups">
              {availableGroups.map(group => (
                <GroupCard 
                key={group.id} 
                group={group} 
                onJoin={handleJoinGroup}
                showJoinButton={true}
                />
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupsPage;