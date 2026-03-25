import api from './api';

export default {
  login: async ({ email, password }: { email: string; password: string }) => {
    const res = await api.post('/users/login', { email, password });
    return res.data;
   
  },
  
  
  register: async ({ name, email, password }: { name: string; email: string; password: string }) => {
    const res = await api.post('/users/register', { name, email, password });
    return res.data;
  },
};