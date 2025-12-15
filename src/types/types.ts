// GROUP RELATED TYPES
export interface Group {
  id: string;
  name: string;
  shortName?: string; 
  description: string;
  fullDescription?: string; 
  currentMembers: number;
  maxMembers: number;
  category: string;
  tags: string[];
  isMember: boolean;
  icon: string;
  activityLevel?: 'high' | 'medium' | 'low';
  createdDate?: string;
}

export interface GroupMember {
  id: string;
  name: string;
  role: 'admin' | 'member';
  joinDate: string;
  avatar?: string;
}

// USER RELATED TYPES 

export interface User {
  id: string;
  name: string;
  email?: string;
  joinDate: string;
  groups: string[]; 
  activityStats?: {
    totalGroups: number;
    activeDays: number;
    contributions: number;
  };
}

// FEED CONTENT TYPES

export type FeedItemType = 
  | 'learning_post' 
  | 'question' 
  | 'resource' 
  | 'meeting' 
  | 'success_story';

export type ResourceType = 'book' | 'article' | 'video' | 'template';

export interface FeedItem {
  id: string;
  type: FeedItemType;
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

export interface Comment {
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


// COMPONENT PROP TYPES 

export interface GroupCardProps {
  group: Group;
  onJoin?: (groupId: string) => void;
  onLeave?: (groupId: string) => void;
  showJoinButton?: boolean;
  compact?: boolean;
}