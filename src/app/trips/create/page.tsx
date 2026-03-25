'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../services/api';
import { useAuthStore } from '../../../store/authStore';

export default function CreateTripPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  const [destination, setDestination] = useState('');
  const [days, setDays] = useState<number>(0);
  const [budget, setBudget] = useState<number>(0);
  const [travel_type, setTravel_type] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!user) return alert('Login required');
    e.preventDefault();
    try {
      const res = await api.post(`/trip/plan/${user.id}`, {
        owner_id: user.id,
        destination,
        days,
        budget,
        travel_type,
        start_date: startDate,
        end_date: endDate,

      });
      console.log(res.data);
      router.push(`/trips/${res.data.id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to create trip');
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6  rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Create a New Trip</h1>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Destination"
          className="p-2 border rounded"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Days"
          className="p-2 border rounded"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          required
        />
        <input
          type="number"
          placeholder="Budget ($)"
          className="p-2 border rounded"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value) || 0)}
          required
        />
        <select
          className="p-2 border rounded bg-black-700 "
          value={travel_type}
          onChange={(e) => setTravel_type(e.target.value)}
        >
          <option value="" className='bg-black'>Travel Mode</option>
          <option  value="Bus" className='bg-black'>Bus</option>
          <option value="Train" className='bg-black'>Train</option>
          <option value="Flight" className='bg-black'>Flight</option>
        </select>


        <input
          type="date"
          placeholder="Start Date"
          className="p-2 border rounded"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />
        <input
          type="date"
          placeholder="End Date"
          className="p-2 border rounded"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
        />

        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Create Trip
        </button>
      </form>
    </div>
  );
}