import { User } from './api';

// Check if we're running in the browser
const isBrowser = typeof window !== 'undefined';

export const setAuthTokens = (accessToken: string, refreshToken: string) => {
  if (!isBrowser) return;
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

export const getAccessToken = () => {
  if (!isBrowser) return null;
  return localStorage.getItem('accessToken');
};

export const getRefreshToken = () => {
  if (!isBrowser) return null;
  return localStorage.getItem('refreshToken');
};

export const clearAuthTokens = () => {
  if (!isBrowser) return;
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
};

export const setUser = (user: User) => {
  if (!isBrowser) return;
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = (): User | null => {
  if (!isBrowser) return null;

  try {
    const userStr = localStorage.getItem('user');
    if (!userStr || userStr === 'undefined') {
      return null;
    }
    return JSON.parse(userStr);
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

export const isAuthenticated = () => {
  if (!isBrowser) return false;
  return !!getAccessToken();
};