import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Group } from '../types/types';
import '../css/GroupCard.css';

/**
 * GroupCard Component Props Interface
 */
interface GroupCardProps {
  group: Group;
  onJoin?: (groupId: string) => void;
  showJoinButton?: boolean;
}


const GroupCard: React.FC<GroupCardProps> = ({ 
  group, 
  onJoin, 
  showJoinButton = true 
}) => {
  const navigate = useNavigate();

  /**
   * Join group feature
   * Prevents default event and calls parent handler
   */
  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent navigation when clicking join button
    if (onJoin) {
      onJoin(group.id);
    }
  };

  /**
   * To group details page
   * Used when clicking on group header
   */
  const handleViewDetails = () => {
    navigate(`/group/${group.id}`);
  };

  // Calculate group capacity percentage for progress bar
  const memberPercentage = (group.currentMembers / group.maxMembers) * 100;
  const isAlmostFull = memberPercentage > 80;

  return (
    <div 
      className={`group-card ${isAlmostFull ? 'almost-full' : ''}`}
      role="article"
      aria-label={`Group: ${group.name}`}
    >
      {/* Clickable group header */}
      <div 
        className="group-header clickable" 
        onClick={handleViewDetails}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${group.name}`}
        onKeyPress={(e) => e.key === 'Enter' && handleViewDetails()}
      >
        <span className="group-icon" aria-hidden="true">{group.icon}</span>
        <div className="group-info">
          <h3 className="group-name">{group.name}</h3>
          <p className="group-members">
            {group.currentMembers}/{group.maxMembers} medlemmer
            {isAlmostFull && (
              <span className="sr-only"> - Snart full</span>
            )}
          </p>
        </div>
      </div>
      
      {/* Group description */}
      <p className="group-description">{group.description}</p>
      
      {/* Group tags */}
      {group.tags && group.tags.length > 0 && (
        <div className="group-tags" aria-label="Group tags">
          {group.tags.map((tag: string) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}
      
      {/* Membership progress bar */}
      <div className="membership-progress" aria-label="Group capacity">
        <div 
          className="progress-bar"
          style={{ width: `${memberPercentage}%` }}
          role="progressbar"
          aria-valuenow={group.currentMembers}
          aria-valuemin={0}
          aria-valuemax={group.maxMembers}
          aria-label={`${group.currentMembers} of ${group.maxMembers} members`}
        ></div>
      </div>
      
      {/* Action buttons */}
      <div className="card-actions">
        <button 
          className="view-details-btn"
          onClick={handleViewDetails}
          aria-label={`See details for ${group.name}`}
        >
          Se detaljer
        </button>
        
        {/* Join button for available groups */}
        {showJoinButton && !group.isMember && (
          <button 
            className={`join-button ${isAlmostFull ? 'warning' : ''}`}
            onClick={handleJoinClick}
            aria-label={`Join ${group.name}`}
          >
            {isAlmostFull ? 'Snart full! Bli med' : 'Bli med i gruppe'}
          </button>
        )}
        
        {/* Member status for joined groups */}
        {group.isMember && (
          <button 
            className="join-button member" 
            disabled
            aria-label={`Already member of ${group.name}`}
          >
            Allerede medlem
          </button>
        )}
      </div>
    </div>
  );
};

export default GroupCard;