export interface User {
  id: number;
  email: string;
  username?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  summary?: string;
  tags?: string;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
  publishedToMedium?: boolean;
  publishedToDevTo?: boolean;
  publishedToHashnode?: boolean;
  publishedToLinkedIn?: boolean;
  publishedToWordPress?: boolean;
  publishedToBlogger?: boolean;
  publishedToTumblr?: boolean;
  publishedToSubStack?: boolean;
}

export interface CreateArticleDto {
  title: string;
  content: string;
  summary?: string;
  tags?: string;
  coverImage?: string;
}

export interface PublishRequest {
  articleId: number;
  platform: string;
}

export interface PlatformConfig {
  name: string;
  icon: string;
  color: string;
  isConfigured: boolean;
}
