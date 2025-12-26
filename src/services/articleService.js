import api from './api';

export const articleService = {
  // Get all articles
  getAllArticles: async (page = 1, limit = 10) => {
    const response = await api.get('/articles', {
      params: { page, limit },
    });
    return response.data;
  },

  // Get single article
  getArticle: async (id) => {
    const response = await api.get(`/articles/${id}`);
    return response.data;
  },

  // Create article
  createArticle: async (articleData) => {
    const response = await api.post('/articles', articleData);
    return response.data;
  },

  // Update article
  updateArticle: async (id, articleData) => {
    const response = await api.put(`/articles/${id}`, articleData);
    return response.data;
  },

  // Delete article
  deleteArticle: async (id) => {
    const response = await api.delete(`/articles/${id}`);
    return response.data;
  },

  // Search articles
  searchArticles: async (query) => {
    const response = await api.get('/articles/search', {
      params: { q: query },
    });
    return response.data;
  },
};
