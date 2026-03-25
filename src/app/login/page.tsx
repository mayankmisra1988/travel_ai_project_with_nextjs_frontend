'use client';

import { useState ,useEffect} from 'react';
import { useAuthStore } from '../../store/authStore';
import { useRouter } from 'next/navigation';
import authService from '../../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace('/dashboard'); // redirect if already logged in
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await authService.login({ email, password });
      login(data);
      router.push('/dashboard');
    } catch (err) {
      alert('Login failed');
    }
  };
  if (user) {
    return null; // or a loading spinner while redirecting
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <input
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="p-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </div>
  );
}