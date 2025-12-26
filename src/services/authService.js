import api from './api';

export const authService = {
  // Login
  login: async (email, password) => {
    // Match backend LoginDto casing: Email, Password
    const response = await api.post('/Auth/login', {
      Email: email,
      Password: password
    });
    return response.data;
  },

  // Register
  register: async (email, password, username) => {
    // Match backend RegisterDto casing (assuming similar pattern)
    const response = await api.post('/Auth/register', {
      Email: email,
      Password: password,
      Username: username
    });
    return response.data;
  },

  // Logout
  logout: async () => {
    // Call backend logout endpoint if exists
    try {
      await api.post('/Auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  // Verify token
  verifyToken: async () => {
    const response = await api.get('/Auth/verify');
    return response.data;
  },

  // Refresh token
  refreshToken: async () => {
    const response = await api.post('/Auth/refresh');
    return response.data;
  },
};
