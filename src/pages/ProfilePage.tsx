import React from 'react';
import { useNavigate } from 'react-router-dom'; // Legg til denne
import '../css/ProfilePage.css';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();

  // Mock user data
  const userData = {
    name: 'Ida Nordmann',
    joinDate: 'januar 2024',
    email: 'ida.nordmann@example.com',
    bio: 'Passionert om læring og fellesskap. Elsker å dele kunnskap og hjelpe andre med å vokse.',
    location: 'Oslo, Norge'
  };

  // Mock statistics
  const userStats = {
    totalGroups: 2,
    activeDays: 14,
    contributions: 8,
    streak: 5
  };

  // Mock recent groups
  const recentGroups = [
    { id: '1', name: 'Ledelsesgruppen', icon: '🎯', members: 87 },
    { id: '2', name: 'Personlig Vekst', icon: '🌱', members: 45 }
  ];

  /**
   * Navigate to group feed when clicking "Åpne" button
   */
  const handleOpenGroup = (groupId: string) => {
    navigate(`/group/${groupId}/feed`);
  };

  /**
   * Navigate to groups page
   */
  const handleSeeAllGroups = () => {
    navigate('/groups');
  };

  /**
   * Placeholder functions for other actions
   */
  const handleEditProfile = () => {
    console.log('Edit profile clicked');
  };

  const handleSettings = () => { 
    console.log('Settings clicked');
  };

  return (
    <div className="profile-page">
      {/* Hero Section */}
      <div className="profile-hero">
        <div className="profile-avatar">
          {userData.name.charAt(0)}
        </div>
        <div className="profile-info">
          <h1>{userData.name}</h1>
          <p className="profile-meta">
            Medlem siden {userData.joinDate} • {userData.location}
          </p>
          <p className="profile-bio">{userData.bio}</p>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="stats-section">
        <h2>Din aktivitet</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <span className="stat-number">{userStats.totalGroups}</span>
              <span className="stat-label">Aktive grupper</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <span className="stat-number">{userStats.activeDays}</span>
              <span className="stat-label">Aktive dager</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-content">
              <span className="stat-number">{userStats.contributions}</span>
              <span className="stat-label">Innlegg</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <span className="stat-number">{userStats.streak}</span>
              <span className="stat-label">Dager på rad</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Groups */}
      <div className="groups-section">
        <h2>Dine grupper</h2>
        <div className="profile-groups">
          {recentGroups.map(group => (
            <div key={group.id} className="profile-group-card">
              <div className="group-icon">{group.icon}</div>
              <div className="group-details">
                <h3>{group.name}</h3>
                <p>{group.members}/148 medlemmer</p>
              </div>
              <button 
                className="group-action-btn"
                onClick={() => handleOpenGroup(group.id)}
                aria-label={`Åpne ${group.name} gruppe`}
              >
                Åpne
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-section">
        <h2>Hurtigvalg</h2>
        <div className="action-buttons">
          <button 
            className="action-btn primary"
            onClick={handleEditProfile}
          >
            Rediger profil
          </button>
          <button 
            className="action-btn secondary"
            onClick={handleSettings}
          >
            Innstillinger
          </button>
          <button 
            className="action-btn secondary"
            onClick={handleSeeAllGroups}
          >
            Se alle grupper
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;