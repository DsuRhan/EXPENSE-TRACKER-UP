// src/services/userApi.ts
import api from './api';

// Define types if not already in types/user.ts
export interface UserProfile {
  id: number;
  email: string;
  fullName: string;
  username?: string;
  address?: string;
  occupation?: string;
  // Add other fields as needed
}

export interface UpdateProfileRequest {
  username?: string;
  address?: string;
  occupation?: string;
  // Add other fields
}

// Real API implementation
export const userAPI = {
  // Get user profile
  getProfile: async (): Promise<UserProfile> => {
    try {
      const response = await api.get('/users/profile');
      return response.data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (data: UpdateProfileRequest): Promise<UserProfile> => {
    try {
      const response = await api.patch('/users/profile', data);
      return response.data;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },
};