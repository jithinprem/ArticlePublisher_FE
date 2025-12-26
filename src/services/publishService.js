import api from './api';

export const publishService = {
  // Publish to Medium
  publishToMedium: async (articleId) => {
    const response = await api.post('/medium/publish', { articleId });
    return response.data;
  },

  // Publish to Dev.to
  publishToDevTo: async (articleId) => {
    const response = await api.post('/devto/publish', { articleId });
    return response.data;
  },

  // Publish to Hashnode
  publishToHashnode: async (articleId) => {
    const response = await api.post('/hashnode/publish', { articleId });
    return response.data;
  },

  // Publish to LinkedIn
  publishToLinkedIn: async (articleId) => {
    const response = await api.post('/linkedin/publish', { articleId });
    return response.data;
  },

  // Publish to WordPress
  publishToWordPress: async (articleId) => {
    const response = await api.post('/wordpress/publish', { articleId });
    return response.data;
  },

  // Publish to Blogger
  publishToBlogger: async (articleId) => {
    const response = await api.post('/blogger/publish', { articleId });
    return response.data;
  },

  // Publish to Tumblr
  publishToTumblr: async (articleId) => {
    const response = await api.post('/tumblr/publish', { articleId });
    return response.data;
  },

  // Get platform status
  getPlatformStatus: async () => {
    const response = await api.get('/platforms/status');
    return response.data;
  },

  // Configure platform
  configurePlatform: async (platform, config) => {
    const response = await api.post(`/${platform}/configure`, config);
    return response.data;
  },
};
