export interface User {
  id: string;
  name: string;
  lowercaseName: string;
  username: string;
  profilePicture: string;
  coverPhoto: string;
  bio: string;
  pronouns?: string;
  fromLocation?: string;
  livesIn?: string;
  work?: { position: string, company: string }[];
  education?: { school: string, degree: string }[];
  relationshipStatus?: 'Single' | 'In a relationship' | 'Married';
  partnerId?: string;
  partner?: User; // Populated client-side
  location: string; // Kept for backward compatibility, will be phased out
  joinDate: string;
  birthday: string;
  gender: 'male' | 'female' | 'other';
  isVerified: boolean;
  friends: { [userId: string]: boolean };
  friendRequests?: { [userId: string]: 'sent' | 'received' };
  privacy?: 'public' | 'friends' | 'private';
  notificationPrefs?: {
    likes: boolean;
    comments: boolean;
    friendRequests: boolean;
    messages: boolean;
    birthdays: boolean;
  };
  blockedUsers?: { [userId: string]: boolean };
  activeStatus?: 'online' | 'offline';
  lastSeen?: number;
  typingIn?: string; // conversationId
}

export interface UserWithMutuals extends User {
  mutualFriendsCount?: number;
  status?: 'sent';
  score?: number; // for ranking
}

export interface Comment {
  id: string;
  authorId: string;
  author?: User; // Will be populated client-side
  content: string;
  timestamp: number;
  likes: { [userId: string]: boolean };
  // FIX: The API processes replies into an array, so the type should be an array of Comments.
  replies?: Comment[];
}

export interface Post {
  id: string;
  authorId: string;
  author: User; // Populated client-side
  content: string;
  imageUrl?: string;
  timestamp: number;
  likes: { [userId: string]: boolean };
  comments: { [commentId: string]: Omit<Comment, 'id'|'author'> & {authorId: string} };
  isSponsored: boolean;
  privacy: 'public' | 'friends';
  // For different post types
  type?: 'standard' | 'relationship';
  relationshipPartnerId?: string;
  relationshipPartnerName?: string;
  relationshipStatus?: 'In a relationship' | 'Married';
  // For shared posts
  isShare?: boolean;
  originalPostId?: string;
  originalPost?: Post; // Populated client-side
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'friend_request' | 'friend_accept' | 'birthday' | 'ad_approved';
  fromUserId: string;
  fromUser?: User; // Populated client-side
  postId?: string;
  link: string;
  timestamp: number;
  read: boolean;
  source?: 'user' | 'system';
}

export interface ChatMessage {
    id: string;
    senderId: string;
    receiverId: string;
    text: string;
    timestamp: number;
    status: 'sent' | 'delivered' | 'seen';
    reactions?: { [emoji: string]: string[] }; // emoji -> list of userIds
    replyTo?: string; // messageId
    originalRepliedMessage?: ChatMessage; // Populated client-side
    originalRepliedAuthor?: User; // Populated client-side
    isUnsent?: boolean;
}

export interface Conversation {
    id:string;
    participants: { [userId: string]: boolean };
    lastMessage: ChatMessage;
    participantDetails?: User; // Populated client-side
    unreadCounts?: { [userId: string]: number };
}

export interface Ad {
  id: string;
  requesterId: string;
  requester?: User; // Populated client-side for admin panel
  content: string;
  imageUrl?: string;
  durationDays: number;
  totalCost: number;
  bkashNumber: string;
  transactionId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: number;
  analytics?: {
    impressions: number;
    clicks: number;
    ctr: string;
  };
}