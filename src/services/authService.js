// frontend/src/services/authService.js
import { api } from './api';

export const authService = {
  // Login user
  async login(credentials) {
    const response = await api.post('/login', credentials);
    
    // Store token if provided (for future use)
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
    }
    
    return response.data;
  },

  // Logout user
  logout() {
    localStorage.removeItem('auth_token');
  },

  // Get stored token
  getToken() {
    return localStorage.getItem('auth_token');
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.getToken();
  },

  // Get current user (from token or localStorage)
  getCurrentUser() {
    const token = this.getToken();
    if (!token) return null;
    
    try {
      // For now, return demo user
      // Later, we'll decode JWT token here
      return {
        id: 1,
        username: 'admin',
        role: 'admin'
      };
    } catch (error) {
      this.logout();
      return null;
    }
  },

  // Register user (for future use)
  async register(userData) {
    const response = await api.post('/register', userData);
    return response.data;
  },

  // Change password
  async changePassword(passwordData) {
    const response = await api.post('/change-password', passwordData);
    return response.data;
  },

  // Forgot password
  async forgotPassword(email) {
    const response = await api.post('/forgot-password', { email });
    return response.data;
  }
};