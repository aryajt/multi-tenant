import apiClient from './client';
import { ApiResponse, User } from '@/types';

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
    '/api/v1/auth/login',
    { email, password }
  );
  return data.data;
};

export const refresh = async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
  const { data } = await apiClient.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
    '/api/v1/auth/refresh',
    { refreshToken }
  );
  return data.data;
};

export const logout = async (refreshToken: string): Promise<void> => {
  await apiClient.post('/api/v1/auth/logout', { refreshToken });
};

export const getMe = async (): Promise<User> => {
  const { data } = await apiClient.get<ApiResponse<User>>('/api/v1/auth/me');
  return data.data;
};
