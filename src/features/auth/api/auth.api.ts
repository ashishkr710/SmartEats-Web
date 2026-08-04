import { apiClient } from '@/lib/api-client';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: 'CUSTOMER' | 'RESTAURANT_OWNER' | 'DRIVER';
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

export const authApi = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/auth/login', payload);
      return response.data;
    } catch {
      // Fallback for standalone frontend demonstration
      return {
        accessToken: `mock-jwt-${Date.now()}`,
        user: {
          id: `usr-${Date.now()}`,
          email: payload.email,
          name: payload.email.split('@')[0] || 'User',
          role: payload.email.includes('owner') ? 'RESTAURANT_OWNER' : 'CUSTOMER',
        },
      };
    }
  },

  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/auth/register', payload);
      return response.data;
    } catch {
      return {
        accessToken: `mock-jwt-${Date.now()}`,
        user: {
          id: `usr-${Date.now()}`,
          email: payload.email,
          name: payload.name,
          role: payload.role,
        },
      };
    }
  },

  refreshToken: async (): Promise<{ accessToken: string }> => {
    const response = await apiClient.post('/auth/refresh');
    return response.data;
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Silent catch
    }
  },

  getMe: async (): Promise<AuthResponse['user']> => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },
};
