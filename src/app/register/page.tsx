'use client';
import { SubmitEvent } from 'react';
import { useState,useEffect } from 'react';
import { useRouter } from 'next/navigation';
import authService from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { isValidEmail } from '@/utils/helpers';


export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const user = useAuthStore((state) => state.user);
  const router = useRouter();


  useEffect(() => {
    if (user) {
      router.replace('/dashboard'); // redirect if already logged in
    }
  }, [user, router]);

    if (user) {
    return null; // or a loading spinner while redirecting
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await authService.register({ name, email, password });
      router.push('/login');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <input
          type="text"
          placeholder="Name"
          className="p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
          value={email}
          onChange={(e) =>setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="p-2 bg-green-600 text-white rounded">Register</button>
      </form>
    </div>
  );
}