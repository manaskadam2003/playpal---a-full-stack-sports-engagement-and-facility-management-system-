import axios from 'axios';
import { User } from '../types';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/auth` : 'http://localhost:5001/api/auth';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData extends LoginData {
  name: string;
  role?: string;
}

// Using the User interface from types/index.ts
// export interface User {
//   _id: string;
//   name: string;
//   email: string;
//   role: string;
//   avatar: string;
//   favoriteSports: string[];
//   skillLevel: string;
// }

const authService = {
  register: async (data: RegisterData) => {
    try {
      const response = await axios.post(`${API_URL}/register`, data);
      if (response.data) {
        // Ensure ID is properly handled
        const userId = response.data._id ? response.data._id.toString() : '';
        
        // Transform the backend response to match our frontend User type
        const user: User = {
          id: userId,
          name: response.data.name,
          email: response.data.email,
          avatar: response.data.avatar || 'https://ui-avatars.com/api/?name=' + response.data.name,
          favoriteSports: response.data.favoriteSports || [],
          skillLevel: response.data.skillLevel || 'Beginner',
          role: response.data.role || 'user'
        };
        
        // Store the token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(user));
        return user;
      }
    } catch (error: any) {
      console.error('Registration error details:', error.message);
      if (error.response) {
        console.error('Server response:', error.response.data);
        console.error('Status code:', error.response.status);
      }
      throw error;
    }
  },

  login: async (data: LoginData) => {
    try {
      const response = await axios.post(`${API_URL}/login`, data);
      if (response.data) {
        // Ensure ID is properly handled
        const userId = response.data._id ? response.data._id.toString() : '';
        
        // Transform the backend response to match our frontend User type
        const user: User = {
          id: userId,
          name: response.data.name,
          email: response.data.email,
          avatar: response.data.avatar || 'https://ui-avatars.com/api/?name=' + response.data.name,
          favoriteSports: response.data.favoriteSports || [],
          skillLevel: response.data.skillLevel || 'Beginner',
          role: response.data.role || 'user'
        };
        
        // Store the token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(user));
        return user;
      }
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        // Ensure user has a valid ID
        if (!user.id) {
          console.error('User data missing ID, clearing session');
          authService.logout();
          return null;
        }
        return user;
      } catch (err) {
        console.error('Error parsing user data', err);
        authService.logout();
        return null;
      }
    }
    return null;
  },

  getToken: (): string | null => {
    return localStorage.getItem('token');
  },

  getProfile: async () => {
    const token = authService.getToken();
    if (!token) throw new Error('No token found');
    
    try {
      const response = await axios.get(`${API_URL}/profile`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data) {
        // Ensure ID is properly handled
        const userId = response.data._id ? response.data._id.toString() : '';
        
        // Transform the backend response to match our frontend User type
        const user: User = {
          id: userId,
          name: response.data.name,
          email: response.data.email,
          avatar: response.data.avatar || 'https://ui-avatars.com/api/?name=' + response.data.name,
          favoriteSports: response.data.favoriteSports || [],
          skillLevel: response.data.skillLevel || 'Beginner',
          role: response.data.role || 'user'
        };
        
        // Update the stored user data
        localStorage.setItem('user', JSON.stringify(user));
        return user;
      }
    } catch (error) {
      console.error('Profile error:', error);
      throw error;
    }
  }
};

export default authService; 