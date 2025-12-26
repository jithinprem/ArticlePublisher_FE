import { API_BASE_URL as ENV_API_BASE_URL } from '@env';

// API Base URL Configuration
export const API_BASE_URL = "http://192.168.1.5:5151/api"; //ENV_API_BASE_URL;

// Platform Icons Mapping
export const PLATFORM_ICONS = {
  medium: 'medium',
  devto: 'dev-to',
  hashnode: 'hexagon-multiple',
  linkedin: 'linkedin',
  wordpress: 'wordpress',
  blogger: 'blogger',
  tumblr: 'tumblr',
  substack: 'email-newsletter',
};

// Platform Colors
export const PLATFORM_COLORS = {
  medium: '#000000',
  devto: '#0A0A0A',
  hashnode: '#2962FF',
  linkedin: '#0077B5',
  wordpress: '#21759B',
  blogger: '#FF5722',
  tumblr: '#35465C',
  substack: '#FF6719',
};

// App Configuration
export const APP_CONFIG = {
  articlesPerPage: 10,
  autoSaveDraftInterval: 30000, // 30 seconds
  tokenRefreshInterval: 3600000, // 1 hour
};
