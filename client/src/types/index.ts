// ============================================
// AION Platform — Type Definitions
// ============================================

// User Types
export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  role: 'user' | 'creator' | 'admin' | 'moderator';
  aiTwinName: string;
  stylePreferences: string[];
  perspectiveScore: number;
  totalInteractions: number;
  language: string;
  isVerified: boolean;
  isBanned: boolean;
  banReason: string | null;
  onboardingDone: boolean;
  createdAt: string;
  lastActiveAt: string | null;
}

export interface PublicUser {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  role: 'user' | 'creator' | 'admin' | 'moderator';
  isVerified: boolean;
  perspectiveScore: number;
  createdAt: string;
}

// Auth Types
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
  displayName?: string;
}

export interface OnboardingData {
  stylePreferences: string[];
  aiTwinName: string;
  language: string;
}

// Content Types
export interface ContentItem {
  id: string;
  creatorId: string;
  title: string;
  description: string | null;
  videoUrl: string | null;
  thumbnailUrl: string | null;
  durationSeconds: number;
  category: string;
  aiContext: string;
  isLiveInteractive: boolean;
  status: 'pending' | 'approved' | 'rejected' | 'hidden';
  viewCount: number;
  likeCount: number;
  saveCount: number;
  interactionCount: number;
  language: string;
  tags: string[];
  perspectiveVector: Record<string, number>;
  createdAt: string;
  creator?: PublicUser;
  isLiked?: boolean;
  isSaved?: boolean;
  isPerspective?: boolean;
}

export interface FeedResponse {
  items: ContentItem[];
  nextPage: number | null;
  total: number;
}

export interface CreateContentPayload {
  title: string;
  description?: string;
  videoUrl?: string;
  category: string;
  aiContext?: string;
  isLiveInteractive: boolean;
  language?: string;
  tags?: string[];
}

// AI Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface AIResponse {
  message: string;
  context?: string;
}

export interface TwinSession {
  id: string;
  messages: ChatMessage[];
  sessionStart: string;
  sessionEnd: string | null;
}

// Achievement Types
export interface Achievement {
  id: string;
  key: string;
  nameTr: string;
  nameEn: string;
  descriptionTr: string;
  descriptionEn: string;
  icon: string;
  condition: {
    type: string;
    threshold: number;
  };
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt?: string;
}

// Connection Types
export interface Connection {
  id: string;
  user: PublicUser;
  sharedContentId: string | null;
  strength: number;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  type: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string | null;
  bodyEn: string | null;
  payload: Record<string, unknown>;
  isRead: boolean;
  createdAt: string;
}

// Admin Types
export interface AdminStats {
  totalUsers: number;
  totalContent: number;
  pendingContent: number;
  totalInteractions: number;
  activeToday: number;
  newUsersWeek: number;
  topCategories: { category: string; count: number }[];
  dailyActivity: { date: string; users: number; interactions: number }[];
}

export interface ContentReport {
  id: string;
  reporterId: string;
  contentId: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'actioned' | 'dismissed';
  reporter?: PublicUser;
  content?: ContentItem;
  createdAt: string;
}

export interface AdminAction {
  id: string;
  adminId: string;
  action: string;
  targetType: string | null;
  targetId: string | null;
  reason: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
}

// Toast Types
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning' | 'achievement';
  title: string;
  message?: string;
  icon?: string;
  duration?: number;
}

// Socket Types
export interface LiveMessage {
  userId: string;
  username: string;
  contentId: string;
  message: string;
  timestamp: string;
}

export interface LiveRoom {
  contentId: string;
  users: { id: string; username: string }[];
  messageCount: number;
}

// Style Preference Categories
export const STYLE_CATEGORIES = [
  { key: 'science', labelTr: 'Bilim & Teknoloji', labelEn: 'Science & Tech', icon: 'atom' },
  { key: 'art', labelTr: 'Sanat & Yaratıcılık', labelEn: 'Art & Creativity', icon: 'palette' },
  { key: 'philosophy', labelTr: 'Felsefe & Düşünce', labelEn: 'Philosophy & Thought', icon: 'brain' },
  { key: 'nature', labelTr: 'Doğa & Keşif', labelEn: 'Nature & Exploration', icon: 'mountain' },
  { key: 'food', labelTr: 'Yemek & Kültür', labelEn: 'Food & Culture', icon: 'chef-hat' },
  { key: 'music', labelTr: 'Müzik & Ses', labelEn: 'Music & Sound', icon: 'music' },
  { key: 'sports', labelTr: 'Spor & Hareket', labelEn: 'Sports & Movement', icon: 'trophy' },
  { key: 'business', labelTr: 'İş & Girişimcilik', labelEn: 'Business & Startups', icon: 'briefcase' },
] as const;

export type StyleCategory = typeof STYLE_CATEGORIES[number]['key'];

// Content Categories
export const CONTENT_CATEGORIES = [
  'Science', 'Tech', 'Food', 'Travel', 'Art', 'Music',
  'Sports', 'Business', 'Education', 'Entertainment', 'General'
] as const;

export type ContentCategory = typeof CONTENT_CATEGORIES[number];
