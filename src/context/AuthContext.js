import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService';
import { saveAuthToken, getAuthToken, saveUserData, getUserData, clearAuthData } from '../utils/storage';
import { API_BASE_URL } from '../config/constants';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await getAuthToken();
      const userData = await getUserData();

      if (token && userData) {
        // Assume token is valid - will be verified on API calls
        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      console.log('🔐 Starting login process...');
      console.log('📧 Email:', email);
      console.log('🌐 API URL:', API_BASE_URL);

      const response = await authService.login(email, password);
      console.log('✅ Login API response:', response);

      // Backend returns { token: "jwt_token" } (camelCase)
      const token = response.token;
      console.log('🎫 Token received:', token ? 'Yes' : 'No');

      await saveAuthToken(token);

      // Create basic user object since backend doesn't return user data
      // You can enhance this by adding a /me endpoint to get user details
      const basicUser = {
        id: 1, // Temporary ID
        email: email,
        username: email.split('@')[0] // Extract username from email
      };

      await saveUserData(basicUser);
      setUser(basicUser);
      setIsAuthenticated(true);
      console.log('✅ Login successful!');
      return { success: true };
    } catch (error) {
      console.error('❌ Login error:', error);
      console.error('❌ Error details:', {
        message: error.message,
        code: error.code,
        response: error.response?.data,
        status: error.response?.status
      });
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Login failed',
      };
    }
  };

  const register = async (email, password, username) => {
    try {
      const response = await authService.register(email, password, username);

      // Backend returns { token: "jwt_token" } (camelCase)
      const token = response.token;
      await saveAuthToken(token);

      // Create user object for registered user
      const newUser = {
        id: 1, // Temporary ID
        email: email,
        username: username
      };

      await saveUserData(newUser);
      setUser(newUser);
      setIsAuthenticated(true);
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed',
      };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await clearAuthData();
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
