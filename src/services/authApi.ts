// src/services/authApi.ts
import api from './api';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types/auth';

// Real API implementation
export const authAPI = {
  // Login user
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    try {
      const response = await api.post('/auth/login', data);
      return response.data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  },

  // Register user
  register: async (data: RegisterRequest): Promise<any> => {
    try {
      const response = await api.post('/auth/register', data);
      return response.data;
    } catch (error) {
      console.error('Error registering:', error);
      throw error;
    }
  },

  // Get current user
  me: async (): Promise<any> => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Error fetching current user:', error);
      throw error;
    }
  },

  // Forgot password
  forgotPassword: async (email: string): Promise<any> => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      console.error('Error sending forgot password:', error);
      throw error;
    }
  },

  // Verify OTP
  verifyOtp: async (data: { userId: string; otpCode: string }): Promise<any> => {
    try {
      const response = await api.post('/auth/verify-otp', {
        userId: data.userId,
        code: data.otpCode
      });
      return response.data;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      throw error;
    }
  },

  // Logout user (client-side token removal, backend notification if needed)
  logout: async (): Promise<any> => {
    // Note: Backend doesn't have a logout endpoint yet
    // For now, just remove token client-side
    // In the future, you could call: await api.post('/auth/logout');
    return { success: true, message: 'Logged out successfully' };
  },
};