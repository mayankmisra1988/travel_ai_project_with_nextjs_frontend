import { useCallback, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';
import { useRouter } from 'next/navigation';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export const useAuth = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const logoutStore = useAuthStore((state) => state.logout);
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Login function
  const login = useCallback(async (data: LoginData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/login', data);
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Register function
  const register = useCallback(async (data: RegisterData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/register', data);
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Logout function
  const logout = useCallback(() => {
    logoutStore();
    localStorage.removeItem('token');
    router.push('/login');
  }, []);

  return { login, register, logout, loading, error };
};