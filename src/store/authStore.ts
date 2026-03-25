// import { create } from 'zustand';

// interface AuthState {
//   setUser: any;
//   user: any;
//   token: string | null;
//   login: (data: any) => void;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   user: null,
//   token: null,
//   login: (data) => {
//     localStorage.setItem('token', data.token);
//     set({ user: data.user, token: data.token });
//   },
//   logout: () => {
//     localStorage.removeItem('token');
//     set({ user: null, token: null });
//   },
// }));










import { create } from 'zustand';

interface AuthState {
  user: any;
  token: string | null;
  isAuthLoaded: boolean; // new flag
  login: (data: any) => void;
  logout: () => void;
  loadAuth: () => void; // method to initialize auth
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthLoaded: false, // initially false
  login: (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    set({ user: data.user, token: data.token, isAuthLoaded: true });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null, isAuthLoaded: true });
  },
  loadAuth: () => {
    // Check localStorage for token/user on app load
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
      set({ token, user: JSON.parse(user), isAuthLoaded: true });
    } else {
      set({ user: null, token: null, isAuthLoaded: true });
    }
  },
}));